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

const siteUrl = new URL(
  'https://between-us-journal.testing-account-au-1.chatgpt.site',
);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: 'Between Us — A Shared Journal',
  description:
    'A couple’s shared journal of photographs, field notes, and ordinary days worth remembering.',
  openGraph: {
    title: 'Between Us — A Shared Journal',
    description:
      'A couple’s shared journal of photographs, field notes, and ordinary days worth remembering.',
    url: siteUrl,
    siteName: 'Between Us',
    type: 'website',
    images: [
      {
        url: new URL('/og.png', siteUrl),
        width: 1200,
        height: 630,
        alt: 'Between Us — A shared journal of photographs and ordinary days.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Between Us — A Shared Journal',
    description:
      'A couple’s shared journal of photographs, field notes, and ordinary days worth remembering.',
    images: [new URL('/og.png', siteUrl)],
  },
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
