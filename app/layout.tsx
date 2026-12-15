import type { Metadata } from 'next';
import { Space_Grotesk, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Stark Industrial — Systems & Graphics Engineering Portfolio',
  description:
    'Personal engineering portfolio featuring an original mechanical Three.js Arc Reactor, verified systems architecture case studies, and interactive technical specifications.',
  openGraph: {
    title: 'Stark Industrial — Systems & Graphics Engineering Portfolio',
    description:
      'Personal engineering portfolio featuring an original mechanical Three.js Arc Reactor, verified systems architecture case studies, and interactive technical specifications.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stark Industrial — Systems & Graphics Engineering Portfolio',
    description:
      'Personal engineering portfolio featuring an original mechanical Three.js Arc Reactor, verified systems architecture case studies, and interactive technical specifications.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-graphite text-porcelain antialiased selection:bg-reactor-cyan/25 selection:text-porcelain">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-porcelain focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-graphite"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
