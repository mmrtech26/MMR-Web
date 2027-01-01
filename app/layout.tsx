import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Schibsted_Grotesk } from 'next/font/google';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Header, { Logo } from '@/components/Header';
import { servicePages } from '@/lib/services';
import { EMAIL, SITE_URL } from '@/lib/site';
import './globals.css';

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--sans' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['500'], variable: '--mono' });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), icons: '/images/favicon.svg' };
export const viewport: Viewport = { themeColor: '#0b2f37' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer>
          <div className="foot">
            <div><Logo /><p>HCC, risk adjustment and ICD-10-CM coding support for healthcare organizations.</p></div>
            <ul>
              {servicePages.map((p) => <li key={p.slug}><Link href={`/${p.slug}/`}>{p.name}</Link></li>)}
            </ul>
            <ul>
              <li><Link href="/hcc-v28-codes/">V28 HCC code lookup</Link></li>
              <li><Link href="/what-is-hcc-coding/">What is HCC coding?</Link></li>
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/careers/">Careers</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
            </ul>
            <div><a href={`mailto:${EMAIL}`}>{EMAIL}</a><p>Working remotely across India</p></div>
          </div>
          <div className="legal-line">
            <span>© 2027 MMR Coding Services. All rights reserved.</span>
            <span><Link href="/privacy/">Privacy policy</Link><Link href="/terms/">Terms and conditions</Link></span>
          </div>
        </footer>
      </body>
    </html>
  );
}
