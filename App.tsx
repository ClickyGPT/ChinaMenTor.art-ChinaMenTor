import React, { useEffect, useRef } from 'react';
import Hero from './components/Hero';
import Positioning from './components/Positioning';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Pricing from './components/Pricing';
import Workflow from './components/Workflow';
import Audience from './components/Audience';
import Testimonials from './components/Testimonials';
import FooterCTA from './components/FooterCTA';
import Navbar from './components/Navbar';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const scrollRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing similar to 'custom-smooth'
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    scrollRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-smoke overflow-x-hidden selection:bg-brand-500 selection:text-black">
      <Navbar />
      <main className="flex flex-col gap-0 relative z-10">
        <Hero />
        <Positioning />
        <Services />
        <Workflow />
        <Audience />
        <Portfolio />
        <Testimonials />
        <Pricing />
        <FooterCTA />
      </main>
    </div>
  );
};

export default App;