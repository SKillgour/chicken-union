import type { Metadata } from 'next';
import './globals.css';
import CUHeader from '@/components/CUHeader';
import CUFooter from '@/components/CUFooter';
import CUScrollAnimations from '@/components/CUScrollAnimations';

export const metadata: Metadata = {
  title: 'Chicken Union | Palmerston North',
  description: "More than just chicken. It's a Union. Crispy, saucy, bold fried chicken at 54 The Square, Palmerston North. Open Tue-Sun 11AM-9PM.",
  openGraph: {
    title: 'Chicken Union | Palmerston North',
    description: "More than just chicken. It's a Union. Crispy, saucy, bold fried chicken at 54 The Square, Palmerston North.",
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CUHeader />
        <main>{children}</main>
        <CUFooter />
        <CUScrollAnimations />
      </body>
    </html>
  );
}
