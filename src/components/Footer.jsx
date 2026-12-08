import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
            <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Which plan fits your home?</p>
            <p>Tell us your device and the channels you follow. A real person answers on WhatsApp, day or night.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Chat on WhatsApp</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">Epix IPTV</Link> (also written EpixIPTV or Epix TV) is an IPTV subscription with <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD movies and series for the screens you own. <Link href="/pricing/">Plans from $35</Link>, with a <Link href="/support/">support team</Link> on WhatsApp 24/7.
            </p>
            <ul className="footer-region" aria-label="Regions served">
              <li>USA</li>
              <li>Canada</li>
              <li>Europe</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title} links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} Epix IPTV. All rights reserved. Not affiliated with any TV network.</p>
          <p>Device, app and channel names belong to their owners and are shown only to describe compatibility.</p>
        </div>
      </div>
    </footer>
  );
}
