import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'VetGuard AI',
  description: 'AI-assisted screening for pet-human communicable disease risk in dogs.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
