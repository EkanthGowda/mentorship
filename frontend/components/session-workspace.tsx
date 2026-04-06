"use client";

import Editor from '@monaco-editor/react';
import { Client, IMessage } from '@stomp/stompjs';
import { useEffect, useRef, useState } from 'react';
import { ChatMessage, CodeSnapshot, SessionResponse, clearAuth, getStoredAuth, listCodeSnapshots, listMessages, saveCodeSnapshot, sendMessage } from '@/lib/api';
import { createSessionClient } from '@/lib/socket';

const defaultCode = `public class SessionNotes {
    public static void main(String[] args) {
        System.out.println("Mentor and student live here.");
    }
}`;

export function SessionWorkspace({ session }: { session: SessionResponse }) {
  const [auth, setAuth] = useState(getStoredAuth());
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [snapshots, setSnapshots] = useState<CodeSnapshot[]>([]);
  const [draft, setDraft] = useState('');
  const [code, setCode] = useState(defaultCode);
  const [status, setStatus] = useState<'connecting' | 'connected' | 'offline'>('connecting');
  const [signalState, setSignalState] = useState('No peer connected yet');
  const clientRef = useRef<Client | null>(null);
  const codeDebounce = useRef<number | null>(null);

  useEffect(() => {
    const currentAuth = getStoredAuth();
    setAuth(currentAuth);
    if (!currentAuth) {
      return;
    }

    listMessages(currentAuth.token, session.id)
      .then(setMessages)
      .catch(() => undefined);
    listCodeSnapshots(currentAuth.token, session.id)
      .then(setSnapshots)
      .catch(() => undefined);

    const client = createSessionClient(currentAuth.token);
    client.onConnect = () => {
      setStatus('connected');
      client.subscribe(`/topic/session/${session.id}/chat`, (frame: IMessage) => {
        const payload = JSON.parse(frame.body) as { payload: string; senderId: string };
        try {
          const message = JSON.parse(payload.payload) as ChatMessage;
          setMessages((current) => [...current, message]);
        } catch {
          setMessages((current) => [
            ...current,
            {
              id: crypto.randomUUID(),
              sessionId: session.id,
              senderId: payload.senderId,
              senderName: 'Participant',
              message: payload.payload,
              createdAt: new Date().toISOString(),
            },
          ]);
        }
      });
      client.subscribe(`/topic/session/${session.id}/code`, (frame: IMessage) => {
        const payload = JSON.parse(frame.body) as { payload: string };
        setCode(payload.payload);
      });
      client.subscribe(`/topic/session/${session.id}/signal`, (frame: IMessage) => {
        const payload = JSON.parse(frame.body) as { type: string; payload: string };
        setSignalState(`Signal ${payload.type}: ${payload.payload.slice(0, 72)}`);
      });
    };
    client.onWebSocketClose = () => setStatus('offline');
    client.activate();
    clientRef.current = client;

    return () => {
      client.deactivate();
      clientRef.current = null;
      if (codeDebounce.current) {
        window.clearTimeout(codeDebounce.current);
      }
    };
  }, [session.id]);

  function publish(destination: string, body: object) {
    clientRef.current?.publish({ destination, body: JSON.stringify(body) });
  }

  async function handleSendMessage() {
    const currentAuth = auth ?? getStoredAuth();
    if (!currentAuth || !draft.trim()) {
      return;
    }
    await sendMessage(currentAuth.token, { sessionId: session.id, senderId: currentAuth.userId, message: draft.trim() });
    publish('/app/chat', { type: 'chat', sessionId: session.id, senderId: currentAuth.userId, payload: draft.trim() });
    setDraft('');
  }

  async function handleSaveSnapshot() {
    const currentAuth = auth ?? getStoredAuth();
    if (!currentAuth) {
      return;
    }
    const snapshot = await saveCodeSnapshot(currentAuth.token, session.id, code);
    setSnapshots((current) => [snapshot, ...current].slice(0, 5));
  }

  function handleCodeChange(value?: string) {
    const nextCode = value ?? '';
    setCode(nextCode);
    if (codeDebounce.current) {
      window.clearTimeout(codeDebounce.current);
    }
    const currentAuth = auth ?? getStoredAuth();
    codeDebounce.current = window.setTimeout(() => {
      if (!currentAuth) {
        return;
      }
      publish('/app/code', { type: 'code', sessionId: session.id, senderId: currentAuth.userId, payload: nextCode });
    }, 250);
  }

  function sendSignal(type: 'offer' | 'answer' | 'ice') {
    const currentAuth = auth ?? getStoredAuth();
    if (!currentAuth) {
      return;
    }
    publish('/app/signal', {
      type,
      sessionId: session.id,
      senderId: currentAuth.userId,
      payload: `${type.toUpperCase()}_${Date.now()}`,
    });
  }

  if (!auth) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white/70">
        <p className="text-lg font-semibold text-white">Authentication required</p>
        <p className="mt-2">Sign in first to open the session workspace.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
      <section className="space-y-6 rounded-[28px] border border-white/10 bg-midnight/90 p-5 shadow-glow">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/30 p-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Session {session.joinCode}</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">{session.mentorName ?? 'Mentor'} + {session.studentName ?? 'Student'}</h2>
          </div>
          <div className="flex items-center gap-3 text-sm text-white/70">
            <span className={`h-2.5 w-2.5 rounded-full ${status === 'connected' ? 'bg-teal' : 'bg-coral'}`} />
            {status}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/35">
          <Editor height="520px" defaultLanguage="java" theme="vs-dark" value={code} onChange={handleCodeChange} options={{ minimap: { enabled: false }, fontSize: 14, automaticLayout: true, tabSize: 4 }} />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <button onClick={() => sendSignal('offer')} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:bg-white/10">Create offer</button>
          <button onClick={() => sendSignal('answer')} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:bg-white/10">Reply with answer</button>
          <button onClick={() => sendSignal('ice')} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:bg-white/10">Send ICE candidate</button>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-white">Code snapshots</p>
            <p className="text-xs text-white/45">Persist the current editor state for later review.</p>
          </div>
          <button onClick={handleSaveSnapshot} className="rounded-full bg-teal px-4 py-2 text-sm font-semibold text-ink">Save snapshot</button>
        </div>
      </section>

      <aside className="space-y-6">
        <section className="rounded-[28px] border border-white/10 bg-midnight/90 p-5 shadow-glow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/45">Chat</p>
              <h3 className="mt-1 text-xl font-semibold">Session messages</h3>
            </div>
            <button onClick={() => clearAuth()} className="rounded-full border border-white/10 px-3 py-2 text-xs text-white/70 hover:bg-white/5">Forget auth</button>
          </div>
          <div className="mt-4 max-h-[320px] space-y-3 overflow-y-auto pr-1">
            {messages.map((message) => (
              <article key={message.id} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                <div className="flex items-center justify-between gap-4 text-xs text-white/45">
                  <span>{message.senderName}</span>
                  <span>{new Date(message.createdAt).toLocaleTimeString()}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-white/85">{message.message}</p>
              </article>
            ))}
            {messages.length === 0 && <p className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-white/45">No messages yet. Start the conversation.</p>}
          </div>
          <div className="mt-4 flex gap-2">
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Say something useful" className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30" />
            <button onClick={handleSendMessage} className="rounded-2xl bg-coral px-4 py-3 text-sm font-semibold text-ink hover:bg-[#ff8c6d]">Send</button>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-midnight/90 p-5 shadow-glow">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Video signaling</p>
          <h3 className="mt-1 text-xl font-semibold">WebRTC state</h3>
          <p className="mt-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-sm text-white/70">{signalState}</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">Offer / Answer routing via STOMP</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">Frontend handles peer connection</div>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-midnight/90 p-5 shadow-glow">
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Snapshots</p>
          <h3 className="mt-1 text-xl font-semibold">Recent saved code</h3>
          <div className="mt-4 space-y-3">
            {snapshots.map((snapshot) => (
              <article key={snapshot.id} className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
                <div className="flex items-center justify-between text-xs text-white/45">
                  <span>{snapshot.authorName}</span>
                  <span>{new Date(snapshot.createdAt).toLocaleString()}</span>
                </div>
                <pre className="mt-2 max-h-28 overflow-hidden text-xs leading-5 text-white/75">{snapshot.code}</pre>
              </article>
            ))}
            {snapshots.length === 0 && <p className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-white/45">No snapshots saved yet.</p>}
          </div>
        </section>
      </aside>
    </div>
  );
}
