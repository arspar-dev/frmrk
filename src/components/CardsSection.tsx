'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CardData {
  tag: string;
  number: string;
  title: string;
  description: string;
  accentColor: string;
  videoSrc: string;
}

const cards: CardData[] = [
  {
    tag: 'GROEIPARTNER',
    number: '01/05',
    title: 'Groeipartner voor e-commerce bedrijven in de scale-up fase.',
    description: 'Voor e-commerce bedrijven in de scale-up fase. Groei niet alleen in omzet, maar ook in winstgevendheid.',
    accentColor: 'var(--color-azure-100)',
    videoSrc: 'https://www.valantic.com/wp-content/uploads/valantic-sap-studie-2025-hero-video.mp4',
  },
  {
    tag: 'GROEISCAN',
    number: '02/05',
    title: 'Binnen 10 minuten zicht op jouw groeikansen',
    description: 'Duis aute irure dolor in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    accentColor: 'var(--color-pink-100)',
    videoSrc: 'https://videos.pexels.com/video-files/5585939/5585939-sd_640_360_25fps.mp4',
  },
  {
    tag: 'GROEISCAN',
    number: '03/05',
    title: 'Binnen 10 minuten zicht op jouw groeikansen 2',
    description: 'Duis aute irure dolor in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    accentColor: 'var(--color-azure-100)',
    videoSrc: 'https://videos.pexels.com/video-files/5585939/5585939-sd_640_360_25fps.mp4',
  },
  {
    tag: 'GROEIPARTNER',
    number: '04/05',
    title: 'Groeipartner voor e-commerce bedrijven in de scale-up fase. 3',
    description: 'Voor e-commerce bedrijven in de scale-up fase. Groei niet alleen in omzet, maar ook in winstgevendheid.',
    accentColor: 'var(--color-pink-100)',
    videoSrc: 'https://www.valantic.com/wp-content/uploads/valantic-sap-studie-2025-hero-video.mp4',
  },
  {
    tag: 'GROEIPARTNER',
    number: '05/05',
    title: 'Groeipartner voor e-commerce bedrijven in de scale-up fase. 4',
    description: 'Voor e-commerce bedrijven in de scale-up fase. Groei niet alleen in omzet, maar ook in winstgevendheid.',
    accentColor: 'var(--color-azure-100)',
    videoSrc: 'https://www.valantic.com/wp-content/uploads/valantic-sap-studie-2025-hero-video.mp4',
  },
];

export default function CardsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cardEls = sectionRef.current.querySelectorAll('.stack-card');
    cardEls.forEach((card) => {
      gsap.fromTo(card,
        { y: 80, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }, []);

  return (
    <section className="relative overflow-hidden" ref={sectionRef} style={{ background: 'linear-gradient(180deg, #2a1020 0%, #2d1222 20%, #352030 50%, #3a1a28 70%, #f2f4f7 98%, #f2f4f7 100%)' }}>
      <div className="padding-global">
        <div className="container-large">
          <div className="py-16 md:py-24">
            {/* Intro card */}
            <div
              className="stack-card relative rounded-3xl overflow-hidden mb-8 flex items-center justify-center"
              style={{
                minHeight: '50vh',
                background: 'linear-gradient(135deg, var(--color-azure-500), var(--color-bg-dark-grey))',
              }}
            >
              <div className="grain-overlay" />
              <div className="relative z-10 text-center p-12">
                <h2 className="display-sm text-white">
                  Wij zijn Mo en Tho
                  <br />
                  <span className="text-[var(--color-azure-100)]">welkom bij FRMWERK</span>
                </h2>
              </div>
            </div>

            {/* Stacking cards */}
            {cards.map((card, index) => (
              <div
                key={index}
                className="stack-card relative rounded-3xl overflow-hidden mb-8"
                style={{ minHeight: '70vh' }}
              >
                {/* Video background */}
                <div className="absolute inset-0">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  >
                    <source src={card.videoSrc} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                {/* Card content */}
                <div className="relative z-10 p-8 md:p-12 flex flex-col h-full" style={{ minHeight: '70vh' }}>
                  {/* Tag line */}
                  <div className="flex justify-between items-center mb-8">
                    <span className="tag-label" style={{ color: card.accentColor }}>
                      {card.tag}
                    </span>
                    <span className="tag-label" style={{ color: card.accentColor }}>
                      {card.number}
                    </span>
                  </div>

                  {/* Main content */}
                  <div className="flex-1 flex flex-col md:flex-row gap-8 md:gap-16 items-end">
                    <div className="flex-1">
                      <h3 className="display-sm text-white">{card.title}</h3>
                    </div>
                    <div className="flex-1 flex flex-col justify-end">
                      <p className="body-lg font-serif text-[var(--color-light-azure)] opacity-90 mb-8">
                        {card.description}
                      </p>
                      <div>
                        <a
                          href="#"
                          className="btn-primary text-white"
                          style={{
                            backgroundColor: card.accentColor,
                            borderColor: card.accentColor,
                          }}
                        >
                          Vertel me meer
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
