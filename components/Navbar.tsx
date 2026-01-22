import React, { useEffect, useRef } from 'react';
import { Video } from 'lucide-react';
import Container from './ui/Container';
import gsap from 'gsap';

const Navbar: React.FC = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      delay: 0.5
    });
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-text-primary pointer-events-none">
      <a 
        href="#main" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-interactive-primary text-text-inverse px-4 py-2 rounded z-[60] font-bold pointer-events-auto"
      >
        Skip to main content
      </a>
      <Container className="flex items-center justify-between h-24 pointer-events-auto">
        <div className="flex items-center gap-2 group cursor-pointer" role="button" aria-label="Go to top">
          <div className="w-8 h-8 flex items-center justify-center text-interactive-primary group-hover:rotate-180 transition-transform duration-500">
            <Video size={24} strokeWidth={2.5} />
          </div>
          <span className="font-extrabold text-xl tracking-tighter uppercase">
            ChinaMenTor<span className="text-interactive-primary">.art</span>
          </span>
        </div>
        <div>
          <a 
            href="#cta"
            className="text-sm font-bold uppercase tracking-widest text-text-secondary hover:text-interactive-primary transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-interactive-primary after:transition-all hover:after:w-full"
          >
            Start Audit
          </a>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;