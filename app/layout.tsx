import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/layout/ThemeContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://xp-tech.community'),
  title: {
    default: 'XP-Tech | Where Tech Meets People',
    template: '%s | XP-Tech',
  },
  description:
    'A global tech community for students, founders, professionals and startups. Connect, build and grow together. Chennai-rooted, globally growing.',
  keywords: [
    'XP-Tech',
    'XperienceTechCommunity',
    'Chennai Tech Community',
    'AI Community',
    'Tech Startups India',
    'Autonomous Agents',
    'Student Developers',
    'Hackathons Chennai',
  ],
  authors: [
    { name: 'Sriram V', url: 'https://www.linkedin.com/in/xperiencetech-community/' },
    { name: 'Febin Prince', url: 'https://www.instagram.com/xperiencetechcommunity/' },
  ],
  creator: 'XperienceTechCommunity',
  icons: {
    icon: '/xp-tech-logo.png',
    apple: '/xp-tech-logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://xp-tech.community',
    title: 'XP-Tech | Where Tech Meets People',
    description:
      'Connect, build and grow with a global network of students, founders, and engineers. Chennai-rooted, globally growing.',
    siteName: 'XP-Tech Community',
    images: [
      {
        url: '/xp-tech-logo.png',
        width: 1024,
        height: 1024,
        alt: 'XP-Tech Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'XP-Tech | Where Tech Meets People',
    description: 'Chennai-rooted, globally growing tech community.',
    images: ['/xp-tech-logo.png'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FDF6EC' },
    { media: '(prefers-color-scheme: dark)', color: '#1A0F2E' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased selection:bg-[#EC1E79] selection:text-white">
        <ThemeProvider>
          {/* Subtle dot-grid ambient background layer */}
          <div className="fixed inset-0 dot-grid pointer-events-none opacity-40 z-[-1]" />
          <Navbar />
          <div className="flex-1 w-full">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
