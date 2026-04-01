'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LiveIndicator } from '@/components/ui/LiveIndicator';

const NAV_ITEMS = [
  { href: '/', label: 'Dashboard' },
  { href: '/trades', label: 'Trades' },
  { href: '/performance', label: 'Performance' },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[#1a1a1a] bg-[#0a0a0a] sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-[#00ff88] font-mono font-medium text-lg tracking-tight">
            GaMi
          </span>
          <span className="text-[#444] text-sm font-mono">
            /dashboard
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 text-sm font-mono rounded transition-colors ${
                pathname === item.href
                  ? 'text-[#e8e8e8] bg-[#1a1a1a]'
                  : 'text-[#666] hover:text-[#aaa] hover:bg-[#141414]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Status */}
        <LiveIndicator />
      </div>
    </header>
  );
}
