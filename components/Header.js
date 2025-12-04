'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/resources', label: 'Resources' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' }
];

export default function Header() {
  const pathname = usePathname();

  return (
    <nav>
      <Link href="/" className="logo" style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-primary)' }}>
        Shree Advisory
      </Link>
      <ul>
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                style={{
                  color: active ? 'var(--color-primary)' : undefined,
                  fontWeight: active ? 600 : 500
                }}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
