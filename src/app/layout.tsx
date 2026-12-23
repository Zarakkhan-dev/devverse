import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif } from 'next/font/google';
import './globals.css';
import './home.css';
import './pages.css';
import { ToastProvider } from '@/components/Toast';

const sans = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-dvx-sans',
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dvx-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Devverse IT Solution — Technology Built Around Your Business',
  description:
    'Devverse turns complex business challenges into thoughtful digital products, dependable platforms and technology that works in the real world. Part of Z Group of Companies.',
  keywords:
    'Devverse, Devverse IT Solution, Z Group, Z Driver, Z Academy, Z Estate, ZPOS, ZEMS, software development, product engineering',
  authors: [{ name: 'Devverse IT Solution' }],
  openGraph: {
    title: 'Devverse IT Solution — Technology Built Around Your Business',
    description:
      'Digital engineering and product studio. End-to-end digital solutions and the Z Group Product Family.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f2efe5',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} scroll-smooth bg-[#f2efe5]`}>
      <body className={`${sans.className} min-h-screen antialiased`}>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
