'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/conversation', label: 'Timeline Trap' },
    { href: '/steambot', label: 'Steambot' },
  ];

  return (
    <>
      {/* Brand Header - Above Navigation */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            {/* Dot-based logo */}
            <div className="relative w-10 h-10">
              <svg width="40" height="40" viewBox="0 0 40 40">
                {/* D shape */}
                <circle cx="8" cy="8" r="3" fill="#000000" />
                <circle cx="8" cy="16" r="3" fill="#000000" />
                <circle cx="8" cy="24" r="3" fill="#000000" />
                <circle cx="8" cy="32" r="3" fill="#000000" />

                <circle cx="16" cy="8" r="3" fill="#000000" />
                <circle cx="16" cy="32" r="3" fill="#000000" />

                <circle cx="24" cy="12" r="3" fill="#000000" />
                <circle cx="24" cy="28" r="3" fill="#000000" />

                <circle cx="32" cy="20" r="3" fill="#000000" />

                {/* C shape accent */}
                <circle cx="20" cy="20" r="2.5" fill="#40C0B0" className="dot-pulse" />
              </svg>
            </div>
            <div>
              <h1 className="alium-heading text-lg leading-none">Difficult Conversation</h1>
              <p className="text-xs text-muted-foreground">Simulator</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 mx-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`alium-body text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'text-foreground border-b-2 border-primary pb-1'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-secondary/10 transition-colors ml-auto"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-border">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block py-2 px-4 rounded-lg alium-body text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'bg-primary/10 text-foreground'
                      : 'text-muted-foreground hover:bg-secondary/10 hover:text-foreground'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
