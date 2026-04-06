"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { register, storeAuth } from '@/lib/api';
import { Topbar } from '@/components/topbar';

export default function SignUpPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState('New Mentor');
  const [email, setEmail] = useState('newmentor@example.com');
  const [password, setPassword] = useState('Password123!');
  const [role, setRole] = useState<'MENTOR' | 'STUDENT'>('MENTOR');
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const auth = await register({ displayName, email, password, role });
      storeAuth(auth);
      router.push('/dashboard');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to create account');
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <Topbar />
      <section className="mx-auto mt-10 max-w-md rounded-[28px] border border-white/10 bg-midnight/90 p-8 shadow-glow">
        <p className="text-xs uppercase tracking-[0.35em] text-white/45">Join the platform</p>
        <h1 className="mt-2 text-3xl font-semibold">Create an account</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="Display name" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/35" />
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Email" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/35" />
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/35" />
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => setRole('MENTOR')} className={`rounded-2xl border px-4 py-3 ${role === 'MENTOR' ? 'border-coral bg-coral text-ink' : 'border-white/10 bg-white/5 text-white/70'}`}>Mentor</button>
            <button type="button" onClick={() => setRole('STUDENT')} className={`rounded-2xl border px-4 py-3 ${role === 'STUDENT' ? 'border-teal bg-teal text-ink' : 'border-white/10 bg-white/5 text-white/70'}`}>Student</button>
          </div>
          {error ? <p className="text-sm text-[#ff9a84]">{error}</p> : null}
          <button className="w-full rounded-2xl bg-coral px-4 py-3 font-semibold text-ink hover:bg-[#ff8c6d]">Create workspace access</button>
        </form>
      </section>
    </main>
  );
}
