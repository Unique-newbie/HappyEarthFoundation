import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Happy Earth Foundation | Nature Conservation, Education & Social Welfare',
  description:
    'Happy Earth Foundation is a grassroots NGO dedicated to nature conservation, community education, healthcare, and social welfare. Join us in building a better world.',
  keywords: [
    'NGO',
    'nature conservation',
    'education',
    'healthcare',
    'social welfare',
    'volunteer',
    'donate',
    'Happy Earth Foundation',
  ],
  openGraph: {
    title: 'Happy Earth Foundation',
    description:
      'Dedicated to nature conservation, community education, healthcare, and social welfare.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Happy Earth Foundation',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className="antialiased">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
