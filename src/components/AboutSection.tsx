'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const revealEls = sectionRef.current.querySelectorAll('.reveal-up');
    revealEls.forEach((el) => {
      gsap.fromTo(el,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    // Swoosh animation
    const swoosh = sectionRef.current.querySelector('.swoosh-line');
    if (swoosh) {
      gsap.fromTo(swoosh,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: swoosh,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #3a0f1e 0%, #4d1325 10%, #6e1c35 30%, #5a1a30 50%, #3d1528 70%, #2a1020 100%)' }}>
      {/* Background blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="blur-element"
          style={{
            background: 'radial-gradient(circle, rgba(164, 41, 80, 0.4) 0%, transparent 70%)',
            width: '80rem',
            height: '50rem',
            top: '-10rem',
            right: '-10rem',
            opacity: 1,
          }}
        />
        <div
          className="blur-element"
          style={{
            background: 'radial-gradient(circle, rgba(77, 19, 37, 0.6) 0%, transparent 70%)',
            width: '80rem',
            height: '50rem',
            bottom: '-10rem',
            left: '-10rem',
            opacity: 1,
          }}
        />
        <div className="grain-overlay" />
      </div>

      <div className="padding-global relative z-10">
        <div className="container py-32 md:py-48">
          {/* First row: Left aligned */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
            <div className="max-w-lg">
              <h2 className="reveal-up display-md text-white mb-8">
                Een bold statement
              </h2>
              <p className="reveal-up body-lg text-[var(--color-light-azure)] opacity-80">
                E-commerce gaat verder dan verkeer en conversie. Het raakt alle aspecten van je bedrijf.
                <br /><br />
                Succes binnen e-commerce vereist dan ook een allesomvattende aanpak.
                <br /><br />
                Precies wat wij hebben.
              </p>
            </div>
            <div />
          </div>

          {/* Second row: Right aligned */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
            <div />
            <div className="max-w-lg">
              <h3 className="reveal-up display-md text-white mb-8">
                Nog een bold statement
              </h3>
              <p className="reveal-up body-lg text-[var(--color-light-azure)] opacity-80">
                E-commerce gaat verder dan verkeer en conversie. Het raakt alle aspecten van je bedrijf.
                <br /><br />
                Succes binnen e-commerce vereist dan ook een allesomvattende aanpak.
                <br /><br />
                Precies wat wij hebben.
              </p>
            </div>
          </div>

          {/* Outro statement */}
          <div className="text-center max-w-5xl mx-auto py-24">
            <div className="reveal-up">
              <h2 className="display-xl text-white font-semibold">
                Wij helpen e-commerce ondernemers kansen zien.
                <br />
                <span className="font-serif italic font-normal text-[var(--color-azure-100)]">
                  Én verzilveren.
                </span>
              </h2>
              <div className="swoosh-line mt-4 mx-auto" style={{ maxWidth: '200px' }}>
                <svg viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 18C40 2 160 2 198 18" stroke="var(--color-azure-100)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
