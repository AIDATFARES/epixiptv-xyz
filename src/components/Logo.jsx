'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: three flat ink bars forming an "E" on a coral tile (same drawing as public/brand/epix-iptv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="16" fill="#f2654f" />
      <rect x="19" y="15" width="28" height="7" rx="3.5" fill="#12161b" />
      <rect x="19" y="28.5" width="21" height="7" rx="3.5" fill="#12161b" />
      <rect x="19" y="42" width="28" height="7" rx="3.5" fill="#12161b" />
    </svg>
  );
}

/** Epix IPTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Epix IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Epix</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
