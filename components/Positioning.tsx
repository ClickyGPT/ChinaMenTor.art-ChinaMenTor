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

    // Pin the section and scroll cards horizontally based on actual content width
    const scrollWidth = cardsEl.scrollWidth;
    const containerWidth = container.offsetWidth;
    
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${scrollWidth}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1
        }
    });

    tl.to(cardsEl, {
        x: () => -(scrollWidth - containerWidth + 48), // +48 for extra padding at the end
        ease: "none"
    });

    return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-background-primary overflow-hidden relative min-h-screen flex items-center py-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none opacity-[0.03]">
            <span className="text-[18vw] font-black leading-none text-text-primary block uppercase tracking-tighter">MOM / LIFE</span>
            <span className="text-[18vw] font-black leading-none text-text-primary block uppercase tracking-tighter">SIMPLE</span>
        </div>

        <Container className="relative z-10 w-full flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            <div className="w-full md:w-[35%] flex-shrink-0">
                <div className="inline-block px-3 py-1 bg-interactive-primary/10 border border-interactive-primary/20 rounded-full text-[10px] font-mono text-interactive-primary mb-6 uppercase tracking-widest">
                  Brand Philosophy
                </div>
                <h2 className="text-5xl lg:text-7xl font-black text-text-primary mb-8 leading-[0.9] uppercase tracking-tighter">
                    Strategic <br/>
                    <span className="text-interactive-primary">Mission.</span>
                </h2>
                <p className="text-lg text-text-secondary font-medium leading-relaxed border-l-2 border-interactive-primary pl-6 max-w-sm">
                    ChinaMentor is dedicated to delivering straightforward tips for moms producing viral short videos. We make mom life easier.
                </p>
                
                {/* Contextual Image / UI Visual - Replaces the dashed placeholder */}
                <div className="mt-12 w-full aspect-[4/5] bg-background-secondary border border-border-strong rounded-2xl relative overflow-hidden flex flex-col p-5 shadow-2xl">
                  <div className="h-3/5 bg-background-primary rounded-xl border border-border-subtle relative overflow-hidden group/viz shadow-inner">
                    {/* Simulated Waveform / Video UI */}
                    <div className="absolute inset-0 bg-gradient-to-t from-interactive-primary/10 to-transparent"></div>
                    <div className="absolute inset-x-0 bottom-6 px-6 flex items-end gap-1 h-16">
                      {[...Array(24)].map((_, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-interactive-primary/30 rounded-t-sm transition-all duration-500" 
                          style={{ 
                            height: `${20 + Math.random() * 80}%`,
                            animation: `grow-shrink ${1.5 + Math.random()}s ease-in-out infinite alternate`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        ></div>
                      ))}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <div className="w-14 h-14 bg-interactive-primary/20 backdrop-blur-md rounded-full flex items-center justify-center border border-interactive-primary/40 group-hover/viz:scale-110 transition-transform">
                          <Icons.Play className="text-interactive-primary w-6 h-6 ml-1" />
                       </div>
                    </div>
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                        <div className="h-1.5 w-16 bg-white/10 rounded-full"></div>
                        <div className="flex gap-1">
                           <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                           <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                        </div>
                    </div>
                  </div>
                  <div className="flex-1 pt-6 space-y-4">
                    <div className="space-y-2">
                        <div className="h-3 w-full bg-border-strong rounded-full overflow-hidden">
                            <div className="h-full bg-interactive-primary w-2/3 animate-[shimmer_2s_infinite]"></div>
                        </div>
                        <div className="h-2 w-2/3 bg-border-subtle rounded-full"></div>
                    </div>
                    <div className="h-12 w-full mt-2 bg-background-tertiary/50 border border-border-strong rounded-lg flex items-center px-4 gap-3">
                      <Icons.TrendingUp className="text-interactive-primary w-4 h-4 animate-spin-slow" />
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-text-primary uppercase tracking-tighter">Viral Strategy: Active</span>
                        <span className="text-[8px] font-mono text-text-helper uppercase tracking-widest">Simplifying Mom Life...</span>
                      </div>
                    </div>
                  </div>
                </div>
            </div>

            <div ref={containerRef} className="w-full md:w-[65%] overflow-visible">
                <div ref={cardsRef} className="flex gap-10 w-fit pl-4 py-10">
                    {positioningCards.map((card) => {
                        const Icon = (Icons as any)[card.icon];
                        return (
                            <Card 
                              key={card.id} 
                              className="w-[85vw] md:w-[420px] h-[520px] flex flex-col justify-between group bg-background-secondary/50 backdrop-blur-sm shadow-xl"
                              padding="lg"
                              hoverable
                            >
                                <div>
                                    <div className="flex justify-between items-start mb-10">
                                        <div className="text-interactive-primary p-4 bg-background-primary border border-border-strong rounded-2xl transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                                            <Icon size={32} strokeWidth={1.5} />
                                        </div>
                                        <div className="text-[10px] font-mono text-text-helper opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-[0.2em]">
                                            Core Protocol
                                        </div>
                                    </div>
                                    <h3 className="text-4xl font-black text-text-primary mb-6 uppercase tracking-tighter leading-none group-hover:text-interactive-primary transition-colors">
                                        {card.title}
                                    </h3>
                                    <p className="text-xl text-text-secondary leading-relaxed font-medium">
                                        {card.description}
                                    </p>
                                </div>
                                <div className="mt-auto">
                                    <div className="flex gap-2 mb-8">
                                        <div className="h-1 w-12 bg-interactive-primary rounded-full"></div>
                                        <div className="h-1 w-4 bg-border-strong rounded-full"></div>
                                        <div className="h-1 w-4 bg-border-strong rounded-full"></div>
                                    </div>
                                    <div className="w-full h-px bg-border-strong group-hover:bg-interactive-primary/30 transition-colors"></div>
                                    <div className="pt-6 flex justify-between items-center text-[10px] font-bold text-text-helper uppercase tracking-widest">
                                        <span>Viral: Yes</span>
                                        <span>Simplicity: Max</span>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                    {/* Spacer for horizontal scroll padding */}
                    <div className="w-24 shrink-0"></div>
                </div>
            </div>
        </Container>
        
        <style dangerouslySetInnerHTML={{ __html: `
            @keyframes grow-shrink {
                from { height: 20%; }
                to { height: 100%; }
            }
            @keyframes shimmer {
                0% { transform: translateX(-100%); }
                100% { transform: translateX(100%); }
            }
        `}} />
    </section>
  );
};

export default Positioning;