"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { clearAuth, createSession, getStoredAuth, joinSession, listSessions, SessionResponse } from '@/lib/api';
import { Topbar } from '@/components/topbar';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();
  const [auth, setAuth] = useState(getStoredAuth());
  const [sessions, setSessions] = useState<SessionResponse[]>([]);
  const [joinCode, setJoinCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const currentAuth = getStoredAuth();
    setAuth(currentAuth);
    if (!currentAuth) {
      return;
    }
    listSessions(currentAuth.token)
      .then(setSessions)
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : 'Failed to load sessions'));
  }, []);

  async function handleCreateSession() {
    const currentAuth = auth ?? getStoredAuth();
    if (!currentAuth) {
      router.push('/sign-in');
      return;
    }
    const session = await createSession(currentAuth.token);
    router.push(`/sessions/${session.id}`);
  }

  async function handleJoinSession() {
    const currentAuth = auth ?? getStoredAuth();
    if (!currentAuth || !joinCode.trim()) {
      return;
    }
    const session = await joinSession(currentAuth.token, joinCode.trim());
    router.push(`/sessions/${session.id}`);
  }

  function handleLogout() {
    clearAuth();
    setAuth(null);
    setSessions([]);
  }

  if (!auth) {
    return (
      <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <Topbar />
        <section className="mx-auto mt-10 max-w-2xl rounded-[28px] border border-white/10 bg-midnight/90 p-8 shadow-glow">
          <h1 className="text-3xl font-semibold">Sign in to continue</h1>
          <p className="mt-3 text-white/70">The dashboard uses your JWT to create or join private sessions.</p>
          <Link href="/sign-in" className="mt-6 inline-flex rounded-full bg-coral px-6 py-3 font-semibold text-ink">Sign in</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <Topbar />
      <section className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6 rounded-[28px] border border-white/10 bg-midnight/90 p-6 shadow-glow">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">Logged in as</p>
            <h1 className="mt-2 text-3xl font-semibold">{auth.displayName}</h1>
            <p className="text-white/60">{auth.email} · {auth.role}</p>
          </div>
          <button onClick={handleCreateSession} className="w-full rounded-2xl bg-coral px-4 py-3 font-semibold text-ink hover:bg-[#ff8c6d]">Create new session</button>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="text-sm font-semibold text-white/80">Join by code</p>
            <input value={joinCode} onChange={(event) => setJoinCode(event.target.value)} placeholder="6-digit code" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/35" />
            <button onClick={handleJoinSession} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white hover:bg-white/10">Join session</button>
          </div>
          <button onClick={handleLogout} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70 hover:bg-white/10">Log out</button>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-midnight/90 p-6 shadow-glow">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/45">Recent sessions</p>
              <h2 className="mt-1 text-2xl font-semibold">Your workspace history</h2>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/60">{sessions.length} items</span>
          </div>
          {error ? <p className="mt-4 text-sm text-[#ff9a84]">{error}</p> : null}
          <div className="mt-4 space-y-3">
            {sessions.map((session) => (
              <Link key={session.id} href={`/sessions/${session.id}`} className="block rounded-2xl border border-white/10 bg-black/25 px-4 py-4 transition hover:border-white/20 hover:bg-white/5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-white/50">Session {session.joinCode}</p>
                    <p className="mt-1 text-lg font-semibold text-white">{session.mentorName ?? 'Mentor'} · {session.studentName ?? 'Student'}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">{session.status}</span>
                </div>
              </Link>
            ))}
            {sessions.length === 0 && <p className="rounded-2xl border border-dashed border-white/10 p-4 text-sm text-white/45">No sessions yet. Create one to get started.</p>}
          </div>
        </div>
      </section>
    </main>
  );
}
