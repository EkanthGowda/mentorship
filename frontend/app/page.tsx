import Link from 'next/link';
import { Topbar } from '@/components/topbar';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
      <Topbar />
      <section className="grid flex-1 gap-8 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60">
            Spring Boot + Next.js + WebSocket
          </div>
          <h2 className="max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
            A private mentorship room for code, chat, and live calls.
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white/70">
            Built for one mentor and one student at a time, with secure auth, join codes, shared editing, persistent chat, and WebRTC signaling over Spring WebSocket.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/sign-up" className="rounded-full bg-coral px-6 py-3 font-semibold text-ink transition hover:translate-y-[-1px] hover:bg-[#ff8c6d]">
              Create account
            </Link>
            <Link href="/dashboard" className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              Open dashboard
            </Link>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-midnight/85 p-6 shadow-glow backdrop-blur-xl">
          <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">Realtime stack</p>
            <div className="mt-4 space-y-4 text-sm text-white/75">
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>JWT auth</span>
                <span className="font-mono text-teal">/api/auth</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Session API</span>
                <span className="font-mono text-coral">/api/sessions</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>WebSocket broker</span>
                <span className="font-mono text-teal">/ws</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                <span>Topics</span>
                <span className="font-mono text-coral">/topic/session/{'{id}'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
