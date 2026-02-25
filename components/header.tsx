'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-context';

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [activeNav, setActiveNav] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (pathname === '/') setActiveNav('home');
    else if (pathname.startsWith('/shop')) setActiveNav('shop');
    else if (pathname.startsWith('/collection')) setActiveNav('collection');
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'shop', label: 'Shop', href: '/shop' },
    { id: 'collection', label: 'Collection', href: '/collection' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 animate-slide-down"
      style={{
        backgroundColor: 'var(--header-bg-glass)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link href="/" className="text-lg font-black tracking-widest" style={{ color: 'var(--header-text)' }}>
            EPITOME
          </Link>
        </div>

        {/* Center Navigation - Pill Style */}
        <div
          className="hidden md:flex items-center gap-1 px-2 py-2 rounded-full"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="px-6 py-2 rounded-full font-medium text-sm tracking-wide transition-all duration-300 relative inline-block"
              style={{
                color:
                  activeNav === item.id
                    ? 'var(--accent)'
                    : 'var(--header-text-muted)',
                backgroundColor:
                  activeNav === item.id
                    ? 'rgba(255, 107, 53, 0.15)'
                    : 'transparent',
              }}
              onMouseEnter={(e) => {
                if (activeNav !== item.id) {
                  (e.target as HTMLElement).style.backgroundColor =
                    'rgba(255, 255, 255, 0.08)';
                  (e.target as HTMLElement).style.color = 'var(--header-text)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeNav !== item.id) {
                  (e.target as HTMLElement).style.backgroundColor =
                    'transparent';
                  (e.target as HTMLElement).style.color =
                    'var(--header-text-muted)';
                }
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          {/* Search Icon */}
          <button
            suppressHydrationWarning
            className="p-2 rounded-lg transition-all duration-300 hover:scale-110"
            style={{
              color: 'var(--header-text)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                'rgba(255, 255, 255, 0.05)';
            }}
            aria-label="Search"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Cart Icon */}
          <Link
            href="/cart"
            className="p-2 rounded-lg transition-all duration-300 hover:scale-110 relative inline-block"
            style={{
              color: 'var(--header-text)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                'rgba(255, 255, 255, 0.05)';
            }}
            aria-label="Shopping cart"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
            {/* Cart Badge */}
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            suppressHydrationWarning
            className="md:hidden p-2 rounded-lg transition-all duration-300"
            style={{
              color: 'var(--header-text)',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                'rgba(255, 255, 255, 0.05)';
            }}
            aria-label="Menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Subtle Bottom Border */}
      <div
        className="h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(255, 255, 255, 0.1), transparent)',
        }}
      />
    </header>
  );
}
