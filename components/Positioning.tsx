import React, { useEffect, useRef } from 'react';
import * as Icons from 'lucide-react';
import Section from './ui/Section';
import Container from './ui/Container';
import Card from './ui/Card';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { positioningCards } from '../data/siteData';

const Positioning: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const cardsEl = cardsRef.current;

    if (!section || !container || !cardsEl) return;

    // Pin the section and scroll cards horizontally
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 1,
            anticipatePin: 1
        }
    });

    tl.to(cardsEl, {
        xPercent: -100 * (positioningCards.length - 1) / positioningCards.length * 1.5,
        ease: "none"
    });

    return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-dark-950 overflow-hidden relative min-h-screen flex items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none opacity-[0.02]">
            <span className="text-[20vw] font-black leading-none text-white block uppercase">AI / SYNC</span>
            <span className="text-[20vw] font-black leading-none text-white block uppercase">HUMAN</span>
        </div>

        <Container className="relative z-10 w-full h-full flex flex-col md:flex-row items-center gap-12 md:gap-24">
            <div className="md:w-1/3 flex-shrink-0">
                <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8 leading-tight uppercase tracking-tight">
                    Mission <br/>
                    <span className="text-brand-500">Control.</span>
                </h2>
                <p className="text-xl text-gray-400 font-normal leading-relaxed border-l-2 border-brand-500 pl-6">
                    Why ChinaMenTor? Because volume wins, but quality converts. We give you both.
                </p>
                
                <div className="mt-12 w-full aspect-[4/5] bg-dark-900 border border-gray-800 rounded-lg flex items-center justify-center p-8">
                  <div className="w-full h-full border-2 border-dashed border-gray-800 rounded flex items-center justify-center">
                    <Icons.CheckCircle className="text-brand-500/20 w-16 h-16" />
                  </div>
                </div>
            </div>

            <div ref={containerRef} className="md:w-2/3 overflow-hidden">
                <div ref={cardsRef} className="flex gap-8 w-fit pl-4">
                    {positioningCards.map((card) => {
                        const Icon = (Icons as any)[card.icon];
                        return (
                            <Card 
                              key={card.id} 
                              className="w-[80vw] md:w-[400px] h-[500px] flex flex-col justify-between group"
                              padding="lg"
                            >
                                <div>
                                    <div className="text-brand-500 mb-8 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                                        <Icon size={40} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-4 uppercase tracking-tight">{card.title}</h3>
                                </div>
                                <div>
                                    <p className="text-lg text-gray-400 leading-relaxed font-normal">{card.description}</p>
                                    <div className="w-full h-px bg-gray-800 mt-8 group-hover:bg-brand-500 transition-colors"></div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </Container>
    </section>
  );
};

export default Positioning;