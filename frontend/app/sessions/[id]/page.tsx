"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getSession, getStoredAuth, SessionResponse } from '@/lib/api';
import { Topbar } from '@/components/topbar';
import { SessionWorkspace } from '@/components/session-workspace';

export default function SessionPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [auth] = useState(getStoredAuth());
  const [session, setSession] = useState<SessionResponse | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth) {
      router.push('/sign-in');
      return;
    }
    getSession(auth.token, params.id)
      .then(setSession)
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : 'Failed to load session'));
  }, [auth, params.id, router]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <Topbar />
      <section className="mt-8 space-y-6">
        {error ? <div className="rounded-3xl border border-white/10 bg-midnight/90 p-6 text-[#ff9a84] shadow-glow">{error}</div> : null}
        {session ? <SessionWorkspace session={session} /> : <div className="rounded-3xl border border-white/10 bg-midnight/90 p-8 text-white/60 shadow-glow">Loading session…</div>}
      </section>
    </main>
  );
}
