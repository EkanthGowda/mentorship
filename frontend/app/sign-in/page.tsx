"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { login, storeAuth } from '@/lib/api';
import { Topbar } from '@/components/topbar';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('mentor@example.com');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    try {
      const auth = await login({ email, password });
      storeAuth(auth);
      router.push('/dashboard');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Unable to sign in');
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <Topbar />
      <section className="mx-auto mt-10 max-w-md rounded-[28px] border border-white/10 bg-midnight/90 p-8 shadow-glow">
        <p className="text-xs uppercase tracking-[0.35em] text-white/45">Welcome back</p>
        <h1 className="mt-2 text-3xl font-semibold">Sign in</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Email" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/35" />
          <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/35" />
          {error ? <p className="text-sm text-[#ff9a84]">{error}</p> : null}
          <button className="w-full rounded-2xl bg-coral px-4 py-3 font-semibold text-ink hover:bg-[#ff8c6d]">Enter workspace</button>
        </form>
      </section>
    </main>
  );
}
