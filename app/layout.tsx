import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://forge-infrastructure.openai.site'),
  title: { default: 'FORGE — Construction & Infrastructure', template: '%s | FORGE' },
  description: 'Precision-led demolition, construction, civil engineering and property development.',
  openGraph: { title: 'FORGE — Construction & Infrastructure', description: 'We build. We transform. We demolish.', images: ['/og.png'] },
  twitter: { card: 'summary_large_image', title: 'FORGE — Construction & Infrastructure', description: 'We build. We transform. We demolish.', images: ['/og.png'] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
