import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Akrom | Portfolio',
  description: 'Shaxsiy portfolyo veb-sayti',
  icons: {
    icon: '/analytics-logo.png',
    shortcut: '/analytics-logo.png',
    apple: '/analytics-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
