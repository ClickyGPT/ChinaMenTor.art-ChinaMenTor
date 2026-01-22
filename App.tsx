import React, { useEffect, useRef, lazy, Suspense } from 'react';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Lazy load below-the-fold components
const Positioning = lazy(() => import('./components/Positioning'));
const Services = lazy(() => import('./components/Services'));
const Workflow = lazy(() => import('./components/Workflow'));
const Audience = lazy(() => import('./components/Audience'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Pricing = lazy(() => import('./components/Pricing'));
const FooterCTA = lazy(() => import('./components/FooterCTA'));

const App: React.FC = () => {
  const scrollRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    scrollRef.current = lenis;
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
      <ErrorBoundary>
        <Navbar />
        <main id="main" className="flex flex-col gap-0 relative z-10">
          <ErrorBoundary>
            <Hero />
          </ErrorBoundary>
          <Suspense fallback={<div className="h-screen bg-dark-950 flex items-center justify-center font-mono text-brand-500 uppercase tracking-widest text-xs">Loading Section...</div>}>
            <ErrorBoundary><Positioning /></ErrorBoundary>
            <ErrorBoundary><Services /></ErrorBoundary>
            <ErrorBoundary><Workflow /></ErrorBoundary>
            <ErrorBoundary><Audience /></ErrorBoundary>
            <ErrorBoundary><Portfolio /></ErrorBoundary>
            <ErrorBoundary><Testimonials /></ErrorBoundary>
            <ErrorBoundary><Pricing /></ErrorBoundary>
            <ErrorBoundary><FooterCTA /></ErrorBoundary>
          </Suspense>
        </main>
      </ErrorBoundary>
    </div>
  );
};

export default App;