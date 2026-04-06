import Link from 'next/link';

export function Topbar() {
  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-black/20 px-6 py-4 backdrop-blur-xl">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-white/45">Mentorship platform</p>
        <h1 className="mt-1 text-lg font-semibold text-white">Mentor to student, without friction</h1>
      </div>
      <nav className="flex items-center gap-4 text-sm text-white/70">
        <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
        <Link href="/sign-in" className="hover:text-white">Sign in</Link>
        <Link href="/sign-up" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white hover:bg-white/10">Start now</Link>
      </nav>
    </header>
  );
}
