'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FrmwrkLogoFull = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 1441 232" fill="none" className="opacity-10">
    <path d="M0 231.45V0.433594H153.242V45.104H50.3119V92.1162H138.021V136.787H50.3119V231.45H0Z" fill="currentColor" />
    <path d="M243.931 231.45H193.619V0.433594H303.184C313.757 0.433594 323.373 2.20764 331.995 5.72025C340.581 9.26833 347.926 14.2711 353.993 20.7641C360.06 27.2571 364.743 35.0629 368.043 44.1106C371.343 53.1582 373.01 63.1993 373.01 74.2338C373.01 89.9164 369.533 103.577 362.579 115.285C355.625 126.994 345.087 135.474 330.966 140.76L376.31 231.45H320.357L279.98 146.721H243.896V231.45H243.931ZM296.869 104.357C304.355 104.357 310.28 102.441 314.573 98.5737C318.867 94.7063 321.031 89.0294 321.031 81.5429V66.9957C321.031 59.5093 318.867 53.7968 314.573 49.9649C310.28 46.0975 304.355 44.1815 296.869 44.1815H243.931V104.428H296.869V104.357Z" fill="currentColor" />
    <path d="M646.71 0.433594L699.009 231.45H649.371L627.515 120.572L615.274 56.3515H614.281L599.698 120.572L574.223 231.45H519.298L493.468 120.572L479.24 56.3515H478.247L466.006 120.572L443.83 231.45H396.18L449.791 0.433594H507.057L536.187 125.539L547.435 176.17H548.428L559.995 125.539L589.125 0.433594H646.71Z" fill="currentColor" />
    <path d="M751.311 231.45L699.012 0.433594H748.65L770.506 111.311L782.747 175.532H783.74L798.323 111.311L823.798 0.433594H878.722L904.553 111.311L918.78 175.532H919.774L932.015 111.311L954.19 0.433594H1001.84L948.229 231.45H890.963L861.834 106.344L850.586 55.7128H849.593L838.026 106.344L808.896 231.45H751.311Z" fill="currentColor" />
    <path d="M1087.24 231.45H1036.93V0.433594H1146.49C1157.06 0.433594 1166.68 2.20764 1175.3 5.72025C1183.89 9.26833 1191.23 14.2711 1197.3 20.7641C1203.37 27.2571 1208.05 35.0629 1211.35 44.1106C1214.65 53.1582 1216.32 63.1993 1216.32 74.2338C1216.32 89.9164 1212.84 103.577 1205.89 115.285C1198.93 126.994 1188.39 135.474 1174.27 140.76L1219.62 231.45H1163.66L1123.29 146.721H1087.2V231.45H1087.24ZM1140.18 104.357C1147.66 104.357 1153.59 102.441 1157.88 98.5737C1162.17 94.7063 1164.34 89.0294 1164.34 81.5429V66.9957C1164.34 59.5093 1162.17 53.7968 1157.88 49.9649C1153.59 46.0975 1147.66 44.1815 1140.18 44.1815H1087.24V104.428H1140.18V104.357Z" fill="currentColor" />
    <path d="M1310.31 115.955L1381.38 0.433594H1440.63L1369.53 115.959L1440.63 231.449H1381.38L1310.31 115.962V231.449H1260V0.433594H1310.31V115.955Z" fill="currentColor" />
  </svg>
);

const footerLinks = {
  services: [
    { label: 'B2B webshop', href: '#' },
    { label: 'B2C webshop', href: '#' },
    { label: 'Online Marketing', href: '#' },
  ],
  resources: [
    { label: 'Luister de podcast', href: 'https://open.spotify.com/show/2D2Y7pOT2Fv8ETEDkKCo4j' },
    { label: 'Join onze community', href: '#' },
    { label: 'De E-commerce monitor', href: 'https://www.ecommercemonitor.nl/' },
  ],
  company: [
    { label: 'Over ons', href: '/over-ons' },
    { label: 'Vacatures', href: '#' },
    { label: 'Contact', href: '/contact' },
  ],
};

const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/frmwrk.ecommerce/', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
  )},
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UC7Dy0ozE1D-iSK7dgTy6xbg', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
  )},
  { label: 'Facebook', href: 'https://www.facebook.com/frmwrk', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
  )},
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/frmwrk/', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
  )},
  { label: 'Spotify', href: 'https://open.spotify.com/show/2D2Y7pOT2Fv8ETEDkKCo4j', icon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
  )},
];

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ctaRef.current) {
      gsap.fromTo(ctaRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, []);

  return (
    <footer ref={footerRef} className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #095b59 0%, #0a4a48 15%, #0d3d3b 30%, #153030 50%, #1a2828 70%, #202020 100%)' }}>
      {/* Background blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="blur-element"
          style={{
            background: 'radial-gradient(circle, rgba(9, 91, 89, 0.5) 0%, transparent 70%)',
            width: '80rem',
            height: '40rem',
            top: '-10rem',
            left: '10%',
            opacity: 1,
          }}
        />
        <div
          className="blur-element"
          style={{
            background: 'radial-gradient(circle, rgba(30, 210, 204, 0.15) 0%, transparent 70%)',
            width: '50rem',
            height: '30rem',
            top: '5rem',
            right: '0%',
            opacity: 1,
          }}
        />
        <div className="grain-overlay" />
      </div>

      <div className="padding-global relative z-10">
        <div className="container pt-24 md:pt-32">
          {/* CTA Section */}
          <div ref={ctaRef} className="text-center mb-24">
            <div className="mb-8 flex justify-center text-[var(--color-light-azure)]">
              <svg xmlns="http://www.w3.org/2000/svg" width="50" viewBox="0 0 50 35" fill="none">
                <path d="M30.9748 0.855225L20.732 17.5L10.4893 34.1448H19.026L29.2687 17.5L39.5115 0.855225H30.9748Z" fill="currentColor" />
                <path d="M19.0256 0.855225H10.4889L0.246094 17.5L10.4889 34.1448H19.0256L8.78279 17.5L19.0256 0.855225Z" fill="currentColor" />
                <path d="M39.5113 0.855225H30.9746L41.2174 17.5L30.9746 34.1448H39.5113L49.7541 17.5L39.5113 0.855225Z" fill="currentColor" />
              </svg>
            </div>
            <h2 className="display-l text-white mb-6">
              Is het tijd om{' '}
              <span className="font-serif italic font-light text-[var(--color-azure-100)]">jouw</span>
              {'  '}
              <span className="font-serif italic font-light text-[var(--color-azure-100)]">webshop</span>
              {' '}op te schalen?
            </h2>
            <div className="mt-8">
              <a
                href="/contact"
                className="inline-flex items-center gap-3 bg-[var(--color-azure-100)] text-[var(--color-bg-dark-grey)] font-medium px-8 py-4 rounded-full text-lg hover:scale-105 transition-transform"
              >
                Aan de slag
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>
          </div>

          {/* Footer links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16">
            <div>
              {footerLinks.services.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between text-[var(--color-light-azure)] hover:text-[var(--color-azure-100)] transition-colors py-3 border-b border-[rgba(255,255,255,0.08)] group"
                >
                  <span className="body-sm">{link.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              ))}
            </div>
            <div>
              {footerLinks.resources.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between text-[var(--color-light-azure)] hover:text-[var(--color-azure-100)] transition-colors py-3 border-b border-[rgba(255,255,255,0.08)] group"
                >
                  <span className="body-sm">{link.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              ))}
            </div>
            <div>
              {footerLinks.company.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between text-[var(--color-light-azure)] hover:text-[var(--color-azure-100)] transition-colors py-3 border-b border-[rgba(255,255,255,0.08)] group"
                >
                  <span className="body-sm">{link.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div className="flex gap-4 mb-12">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.08)] flex items-center justify-center text-[var(--color-light-azure)] hover:bg-[var(--color-azure-100)] hover:text-[var(--color-bg-dark-grey)] transition-all"
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row justify-between items-center py-8 border-t border-[rgba(255,255,255,0.08)]">
            <span className="text-[var(--color-text-grey)] text-sm">&copy;2025 FRMWRK B.V.</span>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-[var(--color-text-grey)] text-sm hover:text-[var(--color-azure-100)] transition-colors flex items-center gap-1">
                Privacy & Cookies
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
              <a href="#" className="text-[var(--color-text-grey)] text-sm hover:text-[var(--color-azure-100)] transition-colors flex items-center gap-1">
                Sitemap
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>
          </div>

          {/* Large background logo */}
          <div className="pb-8 text-[var(--color-light-azure)]">
            <FrmwrkLogoFull />
          </div>
        </div>
      </div>
    </footer>
  );
}
