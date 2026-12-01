import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Header, Footer, WhatsApp, Motion } from '../components/Chrome';
import './globals.css';
import './editorial.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://bouwwonders.nl'),
  title: { default: 'BouwWonders | Bouw, renovatie & interieur in Den Haag', template: '%s | BouwWonders' },
  description: 'BouwWonders realiseert verbouwingen, renovaties, maatwerk interieur, badkamers en stucwerk in Den Haag en omgeving. Vraag vrijblijvend een offerte aan.',
  icons: { icon: '/images/favicon.ico' },
  openGraph: { type: 'website', locale: 'nl_NL', siteName: 'BouwWonders', images: ['/images/projects/badkamer-overzicht.webp'] },
};
export default function RootLayout({children}: {children: ReactNode}) {
  return <html lang="nl"><body><a className="skip" href="#main">Direct naar inhoud</a><Header/>{children}<Footer/><WhatsApp/><Motion/></body></html>;
}
