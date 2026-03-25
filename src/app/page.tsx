'use client';

import SmoothScroll from '../components/SmoothScroll';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import CardsSection from '../components/CardsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactSection from '../components/ContactSection';
import FooterSection from '../components/FooterSection';

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CardsSection />
        <TestimonialsSection />
        <ContactSection />
        <FooterSection />
      </main>
    </SmoothScroll>
  );
}
