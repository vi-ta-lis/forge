import type { Metadata } from 'next';
import './globals.css';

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
      <body>{children}</body>
    </html>
  );
}
