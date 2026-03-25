import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FRMWRK - E-commerce Growth Partner',
  description: 'E-commerce is méér dan een webshop. Het is een veelzijdig speelveld.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
