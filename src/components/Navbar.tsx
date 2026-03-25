'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const FrmwrkLogo = ({ className = '' }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 50 35" fill="none" className={className}>
    <path d="M30.9748 0.855225L20.732 17.5L10.4893 34.1448H19.026L29.2687 17.5L39.5115 0.855225H30.9748Z" fill="currentColor" />
    <path d="M19.0256 0.855225H10.4889L0.246094 17.5L10.4889 34.1448H19.0256L8.78279 17.5L19.0256 0.855225Z" fill="currentColor" />
    <path d="M39.5113 0.855225H30.9746L41.2174 17.5L30.9746 34.1448H39.5113L49.7541 17.5L39.5113 0.855225Z" fill="currentColor" />
  </svg>
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuRef.current || !linksRef.current) return;

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(menuRef.current, { height: '100vh', duration: 0.6, ease: 'power3.inOut', display: 'flex' });
      gsap.fromTo(
        linksRef.current.querySelectorAll('.nav-link-item'),
        { y: '4em', opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.3, ease: 'power3.out' }
      );
    } else {
      document.body.style.overflow = '';
      gsap.to(menuRef.current, { height: 0, duration: 0.5, ease: 'power3.inOut', display: 'none' });
    }
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="padding-global" style={{ paddingTop: '1.5em', paddingBottom: '1.5em' }}>
        <div className="flex items-center justify-between">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="nav-btn text-white"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <a href="/" className="w-10 h-10 flex items-center">
            <FrmwrkLogo className="text-white w-full" />
          </a>

          <a href="/contact" className="nav-btn text-white">
            Contact
          </a>
        </div>
      </div>

      {/* Full screen menu */}
      <div
        ref={menuRef}
        className="fixed inset-0 top-0 bg-[#202020] z-40 hidden flex-col items-center justify-center overflow-hidden"
        style={{ height: 0 }}
      >
        <div ref={linksRef} className="padding-global w-full">
          <div className="flex flex-col md:flex-row gap-8 md:gap-24 justify-center items-start md:items-center">
            <div className="flex flex-col gap-4">
              {[
                { label: 'Home', href: '/' },
                { label: 'Over ons', href: '/over-ons' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link-item text-white display-md hover:text-[var(--color-azure-100)] transition-colors"
                  onClick={() => setMenuOpen(false)}
                  style={{ opacity: 0 }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Podcast', href: '/podcast' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="nav-link-item text-white display-md hover:text-[var(--color-azure-100)] transition-colors"
                  onClick={() => setMenuOpen(false)}
                  style={{ opacity: 0 }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
