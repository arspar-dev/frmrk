'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FrmwrkLogoFull = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 1441 232" fill="none">
    <path d="M0 231.45V0.433594H153.242V45.104H50.3119V92.1162H138.021V136.787H50.3119V231.45H0Z" fill="white" className="hero-logo-char" />
    <path d="M243.931 231.45H193.619V0.433594H303.184C313.757 0.433594 323.373 2.20764 331.995 5.72025C340.581 9.26833 347.926 14.2711 353.993 20.7641C360.06 27.2571 364.743 35.0629 368.043 44.1106C371.343 53.1582 373.01 63.1993 373.01 74.2338C373.01 89.9164 369.533 103.577 362.579 115.285C355.625 126.994 345.087 135.474 330.966 140.76L376.31 231.45H320.357L279.98 146.721H243.896V231.45H243.931ZM296.869 104.357C304.355 104.357 310.28 102.441 314.573 98.5737C318.867 94.7063 321.031 89.0294 321.031 81.5429V66.9957C321.031 59.5093 318.867 53.7968 314.573 49.9649C310.28 46.0975 304.355 44.1815 296.869 44.1815H243.931V104.428H296.869V104.357Z" fill="white" className="hero-logo-char" />
    <path d="M646.71 0.433594L699.009 231.45H649.371L627.515 120.572L615.274 56.3515H614.281L599.698 120.572L574.223 231.45H519.298L493.468 120.572L479.24 56.3515H478.247L466.006 120.572L443.83 231.45H396.18L449.791 0.433594H507.057L536.187 125.539L547.435 176.17H548.428L559.995 125.539L589.125 0.433594H646.71Z" fill="white" className="hero-logo-char" />
    <path d="M751.311 231.45L699.012 0.433594H748.65L770.506 111.311L782.747 175.532H783.74L798.323 111.311L823.798 0.433594H878.722L904.553 111.311L918.78 175.532H919.774L932.015 111.311L954.19 0.433594H1001.84L948.229 231.45H890.963L861.834 106.344L850.586 55.7128H849.593L838.026 106.344L808.896 231.45H751.311Z" fill="white" className="hero-logo-char" />
    <path d="M1087.24 231.45H1036.93V0.433594H1146.49C1157.06 0.433594 1166.68 2.20764 1175.3 5.72025C1183.89 9.26833 1191.23 14.2711 1197.3 20.7641C1203.37 27.2571 1208.05 35.0629 1211.35 44.1106C1214.65 53.1582 1216.32 63.1993 1216.32 74.2338C1216.32 89.9164 1212.84 103.577 1205.89 115.285C1198.93 126.994 1188.39 135.474 1174.27 140.76L1219.62 231.45H1163.66L1123.29 146.721H1087.2V231.45H1087.24ZM1140.18 104.357C1147.66 104.357 1153.59 102.441 1157.88 98.5737C1162.17 94.7063 1164.34 89.0294 1164.34 81.5429V66.9957C1164.34 59.5093 1162.17 53.7968 1157.88 49.9649C1153.59 46.0975 1147.66 44.1815 1140.18 44.1815H1087.24V104.428H1140.18V104.357Z" fill="white" className="hero-logo-char" />
    <path d="M1310.31 115.955L1381.38 0.433594H1440.63L1369.53 115.959L1440.63 231.449H1381.38L1310.31 115.962V231.449H1260V0.433594H1310.31V115.955Z" fill="white" className="hero-logo-char" />
  </svg>
);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current || !sectionRef.current || !logoWrapRef.current) return;

    const words = titleRef.current.querySelectorAll('.split-word');

    // Animate title words in
    gsap.fromTo(
      words,
      { y: 40, opacity: 0, filter: 'blur(10px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.8,
        stagger: 0.06,
        ease: 'power3.out',
        delay: 0.3,
      }
    );

    // Title blur on scroll
    gsap.to(titleRef.current, {
      filter: 'blur(20px)',
      opacity: 0,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '30% top',
        scrub: 1,
      },
    });

    // Logo parallax on scroll
    gsap.to(logoWrapRef.current, {
      yPercent: -40,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      },
    });

    // Animate logo chars
    const chars = logoWrapRef.current.querySelectorAll('.hero-logo-char');
    gsap.fromTo(
      chars,
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 1,
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden" style={{ background: 'linear-gradient(180deg, #0a3d3b 0%, #1a4a48 15%, #3d2a3a 40%, #6e1c35 65%, #4d1325 85%, #3a0f1e 100%)' }}>
      {/* Background blur effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="blur-element"
          style={{
            background: 'radial-gradient(circle, rgba(30, 210, 204, 0.4) 0%, transparent 70%)',
            width: '100rem',
            height: '60rem',
            top: '-30rem',
            left: '-10%',
            opacity: 1,
          }}
        />
        <div
          className="blur-element"
          style={{
            background: 'radial-gradient(circle, rgba(110, 28, 53, 0.8) 0%, transparent 70%)',
            width: '100rem',
            height: '70rem',
            bottom: '-20rem',
            left: '0%',
            opacity: 1,
          }}
        />
        <div
          className="blur-element"
          style={{
            background: 'radial-gradient(circle, rgba(164, 41, 80, 0.5) 0%, transparent 60%)',
            width: '60rem',
            height: '40rem',
            bottom: '-10rem',
            right: '-10%',
            opacity: 1,
          }}
        />
        <div className="grain-overlay" />
      </div>

      {/* Content */}
      <div className="padding-global relative z-10 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center max-w-5xl mx-auto pt-24 pb-32">
          <h1
            ref={titleRef}
            className="display-xl text-white"
            style={{ lineHeight: 1.05 }}
          >
            <span className="split-word inline-block">E-commerce</span>{' '}
            <span className="split-word inline-block">is</span>{' '}
            <span className="split-word inline-block font-serif italic font-light text-[var(--color-azure-100)]">
              méér
            </span>{' '}
            <span className="split-word inline-block">dan</span>
            <br />
            <span className="split-word inline-block">een</span>{' '}
            <span className="split-word inline-block">webshop</span>
            <br />
            <br />
            <span className="split-word inline-block">Het</span>{' '}
            <span className="split-word inline-block">is</span>{' '}
            <span className="split-word inline-block">een</span>{' '}
            <span className="split-word inline-block font-serif italic font-light text-[var(--color-azure-100)]">
              veelzijdig
            </span>{' '}
            <span className="split-word inline-block font-serif italic font-light text-[var(--color-azure-100)]">
              speelveld
            </span>
          </h1>
        </div>
      </div>

      {/* Large FRMWRK logo at bottom */}
      <div
        ref={logoWrapRef}
        className="absolute bottom-0 left-0 w-full pointer-events-none"
        style={{ transform: 'translateY(0%)' }}
      >
        <div className="padding-global">
          <FrmwrkLogoFull />
        </div>
      </div>
    </section>
  );
}
