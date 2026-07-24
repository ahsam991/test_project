import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'PricePulse AI - Bangladesh\'s Intelligent Price Comparison Platform',
  description: 'Monitor prices across Bangladesh\'s top online marketplaces. Get alerts on price drops, flash sales, and the best deals.',
  keywords: ['price comparison', 'Bangladesh', 'deals', 'shopping', 'Daraz', 'electronics', 'fashion'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
