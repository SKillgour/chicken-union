'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CUHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`cu-nav${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <div className="cu-nav-inner">
            <Link href="/" className="cu-nav-logo" onClick={closeMenu}>
              CHICKEN <span>UNION</span>
            </Link>

            <ul className="cu-nav-links">
              <li>
                <Link href="/menu" className="cu-nav-link">Menu</Link>
              </li>
              <li>
                <Link href="/about" className="cu-nav-link">About</Link>
              </li>
            </ul>

            <a
              href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
              target="_blank"
              rel="noopener noreferrer"
              className="cu-nav-cta cu-nav-desktop-cta"
            >
              Order Now
            </a>

            <button
              className={`cu-hamburger${menuOpen ? ' open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`cu-mobile-menu${menuOpen ? ' open' : ''}`}>
        <Link href="/" className="cu-mobile-link" onClick={closeMenu}>Home</Link>
        <Link href="/menu" className="cu-mobile-link" onClick={closeMenu}>Menu</Link>
        <Link href="/about" className="cu-mobile-link" onClick={closeMenu}>About</Link>
        <a
          href="https://order.tabin.co.nz/bb42b545-99d9-430d-bf62-2f4ab244a619"
          target="_blank"
          rel="noopener noreferrer"
          className="cu-btn-primary"
          onClick={closeMenu}
        >
          Order Now
        </a>
      </div>
    </>
  );
}
