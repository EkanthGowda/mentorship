import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mentorship Platform',
  description: 'Real-time mentor and student collaboration with auth, chat, code, and video signaling.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-ink text-white antialiased">
        {children}
      </body>
    </html>
  );
}
