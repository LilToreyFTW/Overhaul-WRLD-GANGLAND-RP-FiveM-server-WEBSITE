'use client';

import Link from 'next/link';
import { useState } from 'react';

interface NavLink {
  href: string;
  label: string;
}

export default function Navbar({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-owg-dark/95 backdrop-blur-md border-b border-owg-gold/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-heading text-2xl text-owg-gold tracking-wider">OWGLRP</span>
            <span className="text-sm text-zinc-400 hidden sm:inline">2026</span>
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-zinc-300 hover:text-owg-gold transition-colors rounded"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://discord.gg/gjtatSj2dt"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 bg-owg-gold text-owg-dark font-semibold rounded hover:bg-owg-gold/90 transition-colors"
            >
              Discord
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden py-4 border-t border-zinc-800">
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 text-zinc-300 hover:text-owg-gold hover:bg-owg-charcoal rounded"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://discord.gg/gjtatSj2dt"
                target="_blank"
                rel="noopener noreferrer"
                className="mx-4 mt-2 px-4 py-3 bg-owg-gold text-owg-dark font-semibold rounded text-center"
              >
                Join Discord
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
