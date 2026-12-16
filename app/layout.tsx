import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

/**
 * Geist for display, UI and body; Geist Mono for the metadata layer and figure
 * numerals only. No third face.
 *
 * The variable names here are the contract with `styles/tokens.css`, which
 * reads `--font-geist-sans` and `--font-geist-mono`. Renaming either without
 * changing the token silently drops the app to the system sans — a custom
 * property with no value voids its whole declaration rather than falling back.
 */
const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Validator — get clear on your idea before you build it',
    template: '%s · Validator',
  },
  description:
    'Describe your idea in a sentence. Get a clear written version of it, research where every claim links to a real source, and a list of what to do next. No score, no verdict.',
  openGraph: {
    type: 'website',
    title: 'Validator — get clear on your idea before you build it',
    description:
      'A clear written version of your idea, evidence with every claim linked to a source, and what to do next.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
