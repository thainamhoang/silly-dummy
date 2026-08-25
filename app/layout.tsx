import type { Metadata } from 'next';
import { EB_Garamond, Geist, Geist_Mono } from 'next/font/google';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const ebGaramond = EB_Garamond({
  variable: '--font-eb-garamond',
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const deploymentUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.VERCEL_PROJECT_PRODUCTION_URL ??
  process.env.VERCEL_URL ??
  'http://localhost:3000';

const siteUrl = new URL(
  deploymentUrl.startsWith('http') ? deploymentUrl : `https://${deploymentUrl}`,
);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'Silly Dummy',
    template: '%s — Silly Dummy',
  },
  description:
    'A couple’s shared journal of photographs, field notes, and ordinary days worth remembering.',
  openGraph: {
    title: 'Silly Dummy',
    description:
      'A couple’s shared journal of photographs, field notes, and ordinary days worth remembering.',
    url: siteUrl,
    siteName: 'Silly Dummy',
    type: 'website',
    images: [
      {
        url: new URL('/og.png', siteUrl),
        width: 1200,
        height: 630,
        alt: 'Silly Dummy — A shared journal of photographs and ordinary days.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Silly Dummy',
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
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${ebGaramond.variable}`}
      >
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
