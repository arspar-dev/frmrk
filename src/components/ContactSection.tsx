'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      const elements = contentRef.current.querySelectorAll('.reveal-item');
      elements.forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #3a0f1e 0%, #6e1c35 8%, #cc2459 20%, #e6497b 35%, #d65a8a 45%, #a87090 55%, #5a8a8a 70%, #1a8a85 80%, #0d6b67 90%, #095b59 100%)' }}>
      {/* Background blurs for smoother transition */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blur-element" style={{ background: 'radial-gradient(circle, rgba(230, 73, 123, 0.3) 0%, transparent 70%)', width: '80rem', height: '50rem', top: '-10rem', left: '-20%', opacity: 1 }} />
        <div className="blur-element" style={{ background: 'radial-gradient(circle, rgba(30, 210, 204, 0.4) 0%, transparent 70%)', width: '80rem', height: '50rem', bottom: '-15rem', right: '-10%', opacity: 1 }} />
        <div className="grain-overlay" />
      </div>
      <div className="padding-global relative z-10">
        <div className="container py-32 md:py-48" ref={contentRef}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left side */}
            <div>
              <div className="reveal-item">
                <span className="tag-label text-[var(--color-pink-100)] mb-4 block">CONTACT</span>
                <h2 className="display-md text-white mb-12">
                  Waar kunnen we je mee{' '}
                  <span className="text-[var(--color-pink-100)]">helpen?</span>
                </h2>
              </div>

              {/* Contact methods */}
              <div className="space-y-6 mb-12">
                <a
                  href="tel:+31108200320"
                  className="reveal-item flex items-center justify-between p-6 rounded-2xl border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.05)] transition-colors group"
                >
                  <span className="display-sm text-white group-hover:text-[var(--color-azure-100)] transition-colors">
                    010 - 8200 320
                  </span>
                  <div className="w-12 h-12 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </div>
                </a>

                <a
                  href="mailto:groei@frmwrk.nl?subject=Enquiry"
                  className="reveal-item flex items-center justify-between p-6 rounded-2xl border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.05)] transition-colors group"
                >
                  <span className="display-sm text-white group-hover:text-[var(--color-azure-100)] transition-colors">
                    groei@frmwrk.nl
                  </span>
                  <div className="w-12 h-12 rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </div>
                </a>
              </div>

              {/* Team members */}
              <div className="reveal-item grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-azure-300)] overflow-hidden flex-shrink-0">
                    <img
                      src="https://cdn.prod.website-files.com/68c9ac6f390c1a8e67e0ab87/68c9ac6f390c1a8e67e0aba2_frmwrk_over_ons-tom.avif"
                      alt="Thomas van Rooijen"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-white font-medium">Thomas van Rooijen</p>
                    <p className="text-[var(--color-text-grey)] text-sm">Managing Partner</p>
                    <a href="mailto:t.vanrooijen@frmwrk.nl" className="text-[var(--color-azure-100)] text-sm hover:underline block mt-1">
                      t.vanrooijen@frmwrk.nl
                    </a>
                    <a href="#" className="text-[var(--color-azure-100)] text-sm hover:underline block">
                      06-48875362
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-azure-300)] overflow-hidden flex-shrink-0">
                    <img
                      src="https://cdn.prod.website-files.com/68c9ac6f390c1a8e67e0ab87/68c9ac6f390c1a8e67e0aba1_frmwrk_over_ons-mo.avif"
                      alt="Muhammed Aydogan"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-white font-medium">Muhammed Aydogan</p>
                    <p className="text-[var(--color-text-grey)] text-sm">Marketing Specialist</p>
                    <a href="mailto:m.aydogan@frmwrk.nl" className="text-[var(--color-azure-100)] text-sm hover:underline block mt-1">
                      m.aydogan@frmwrk.nl
                    </a>
                    <a href="#" className="text-[var(--color-azure-100)] text-sm hover:underline block">
                      06-48875362
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side */}
            <div className="space-y-8">
              {/* WhatsApp */}
              <div className="reveal-item bg-[rgba(255,255,255,0.05)] backdrop-blur-sm rounded-2xl p-8 border border-[rgba(255,255,255,0.08)]">
                <div className="flex gap-6 items-start">
                  <div className="w-32 h-32 bg-white rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src="https://cdn.prod.website-files.com/689267aa68587af075990cad/688fb8cce060aa7727cea0bd_frmwrk_whatsapp_qr.png"
                      alt="WhatsApp QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-lg mb-2">Whatsapp</h3>
                    <p className="text-[var(--color-light-azure)] opacity-80 text-sm mb-4">
                      Scan de QR code om via je telefoon met ons te chatten.
                    </p>
                    <a href="#" className="text-[var(--color-azure-100)] text-sm hover:underline flex items-center gap-1">
                      Of chat direct via desktop
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Office location */}
              <div className="reveal-item bg-[rgba(255,255,255,0.05)] backdrop-blur-sm rounded-2xl p-8 border border-[rgba(255,255,255,0.08)]">
                <h3 className="text-[var(--color-text-grey)] text-sm font-medium mb-2">FRMWRK HQ</h3>
                <p className="text-white">Vasteland 78</p>
                <p className="text-white mb-4">3011 BN Rotterdam</p>
                <a href="#" className="text-[var(--color-azure-100)] text-sm hover:underline flex items-center gap-1">
                  Route via Google Maps
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 flex gap-4 overflow-hidden pointer-events-none opacity-20">
        <div className="w-1/3 h-1 bg-[var(--color-azure-100)] rounded-full" />
        <div className="w-1/3 h-1 bg-[var(--color-pink-100)] rounded-full" />
        <div className="w-1/3 h-1 bg-[var(--color-azure-100)] rounded-full" />
      </div>
    </section>
  );
}
