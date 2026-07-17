import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'VetGuard AI', description: 'Machine-learning-based zoonotic disease screening for dogs.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
