import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'WACC Playground',
  description: 'Interactive WACC explorer for client discussions'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
