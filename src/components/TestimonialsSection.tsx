'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote: '\u201CFRMWRK dacht vooruit en deelde hun inzichten actief binnen het collectief. Ze hebben er zichtbaar veel tijd en energie in gestoken en dat waarderen we enorm.\u201D',
    name: 'Dexter Driessen',
    role: 'CEO',
    company: 'CROP',
  },
  {
    quote: '\u201CDe professionaliteit van FRMWRK gaf ons de boost die we online nodig hadden. Hun resultaat-gerichte aanpak, investeren zolang het werkt, helpt ons bijna onbeperkt groeien.\u201D',
    name: 'Dexter Driessen',
    role: 'CEO',
    company: 'CROP',
  },
  {
    quote: '\u201CFRMWRK dacht vooruit en deelde hun inzichten actief binnen het collectief. Ze hebben er zichtbaar veel tijd en energie in gestoken en dat waarderen we enorm.\u201D',
    name: 'Dexter Driessen',
    role: 'CEO',
    company: 'CROP',
  },
  {
    quote: '\u201CFRMWRK dacht vooruit en deelde hun inzichten actief binnen het collectief. Ze hebben er zichtbaar veel tijd en energie in gestoken en dat waarderen we enorm.\u201D',
    name: 'Dexter Driessen',
    role: 'CEO',
    company: 'CROP',
  },
  {
    quote: '\u201CFRMWRK dacht vooruit en deelde hun inzichten actief binnen het collectief. Ze hebben er zichtbaar veel tijd en energie in gestoken en dat waarderen we enorm.\u201D',
    name: 'Dexter Driessen',
    role: 'CEO',
    company: 'CROP',
  },
  {
    quote: '\u201CFRMWRK dacht vooruit en deelde hun inzichten actief binnen het collectief. Ze hebben er zichtbaar veel tijd en energie in gestoken en dat waarderen we enorm.\u201D',
    name: 'Dexter Driessen',
    role: 'CEO',
    company: 'CROP',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    const reveals = sectionRef.current.querySelectorAll('.reveal-up');
    reveals.forEach((el) => {
      gsap.fromTo(el,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
        }
      );
    });
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (index < 0 || index >= testimonials.length) return;
    setActiveIndex(index);
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #f2f4f7 0%, #d4a0a8 5%, #8c2848 15%, #6e1c35 30%, #4d1325 60%, #3a0f1e 100%)' }}>
      {/* Background blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="blur-element" style={{ background: 'radial-gradient(circle, rgba(110, 28, 53, 0.5) 0%, transparent 70%)', width: '80rem', height: '50rem', top: '-10rem', left: '-10rem', opacity: 1 }} />
        <div className="blur-element" style={{ background: 'radial-gradient(circle, rgba(77, 19, 37, 0.4) 0%, transparent 70%)', width: '60rem', height: '40rem', bottom: '-5rem', right: '-5rem', opacity: 1 }} />
        <div className="grain-overlay" />
      </div>

      <div className="padding-global relative z-10">
        <div className="container-large">
          <div className="py-24 md:py-40">
            {/* Header */}
            <div className="max-w-2xl mb-16">
              <span className="tag-label text-[var(--color-azure-100)] mb-4 block">TESTIMONIALS</span>
              <h2 className="display-md text-white">
                Maar neem het niet alleen van ons aan{' '}
                <br />
                <span className="text-[var(--color-azure-100)]">
                  dit is wat anderen over ons zeggen
                </span>
              </h2>
              <div className="flex items-center gap-0 mt-6">
                <div className="w-10 h-10 rounded-full bg-[var(--color-azure-400)] overflow-hidden border-2 border-[var(--color-bg-dark-grey)]">
                  <img src="https://cdn.prod.website-files.com/68c9ac6f390c1a8e67e0ab87/68d4498fc71dd27d13592d25_image.jpg" alt="" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full bg-[var(--color-azure-400)] overflow-hidden -ml-3 border-2 border-[var(--color-bg-dark-grey)]">
                  <img src="https://cdn.prod.website-files.com/68c9ac6f390c1a8e67e0ab87/68d4498f28c0cf20a66c35f7_image-1.jpg" alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Slider */}
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  width: `${testimonials.length * 100}%`,
                  transform: `translateX(-${activeIndex * (100 / testimonials.length)}%)`,
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="flex-shrink-0 pr-4" style={{ width: `${100 / testimonials.length}%` }}>
                    <div className="bg-[rgba(255,255,255,0.05)] backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-[rgba(255,255,255,0.08)]">
                      <div className="mb-8">
                        <p className="body-rg text-[var(--color-light-azure)] leading-relaxed">{testimonial.quote}</p>
                      </div>
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-[var(--color-azure-400)] overflow-hidden">
                            <img src="https://cdn.prod.website-files.com/68c9ac6f390c1a8e67e0ab87/68d4498fad003b65c25a0ed7_image-2.jpg" alt="" className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <div className="body-sm text-white font-medium">{testimonial.name}</div>
                            <div className="body-tn text-[var(--color-text-grey)]">{testimonial.role}, {testimonial.company}</div>
                          </div>
                        </div>
                        <img src="https://cdn.prod.website-files.com/68c9ac6f390c1a8e67e0ab87/68d16c8fab005ac13769f313_Group%202843.png" alt="Client logo" className="h-8 opacity-80" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === activeIndex ? 'bg-[var(--color-azure-100)] scale-125' : 'bg-[var(--color-light-azure)] opacity-40'}`}
                  />
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => goToSlide(activeIndex - 1)} disabled={activeIndex === 0} className="w-12 h-12 rounded-full border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors disabled:opacity-30">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button onClick={() => goToSlide(activeIndex + 1)} disabled={activeIndex === testimonials.length - 1} className="w-12 h-12 rounded-full border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors disabled:opacity-30">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
