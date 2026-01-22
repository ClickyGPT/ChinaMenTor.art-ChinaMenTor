import React, { useEffect, useRef } from 'react';
import { Zap, UserCheck, TrendingUp, Layers, CheckCircle } from 'lucide-react';
import Section from './ui/Section';
import Container from './ui/Container';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const cards = [
  {
    icon: <Zap size={40} />,
    title: "AI-Powered",
    description: "Proprietary algorithms scan hours of footage in minutes to find viral hooks."
  },
  {
    icon: <UserCheck size={40} />,
    title: "Human-Refined",
    description: "Expert editors add the nuance, humor, and pacing AI can't replicate."
  },
  {
    icon: <TrendingUp size={40} />,
    title: "Conversion-First",
    description: "Every clip is engineered to drive clicks, follows, and sales."
  },
  {
    icon: <Layers size={40} />,
    title: "Dashboard",
    description: "Real-time tracking of your content pipeline and performance metrics."
  },
  {
    icon: <CheckCircle size={40} />,
    title: "Efficiency",
    description: "Turn one recording session into a month of social content."
  }
];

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
            end: "+=300%", // Scroll distance
            pin: true,
            scrub: 1,
            anticipatePin: 1
        }
    });

    tl.to(cardsEl, {
        xPercent: -100 * (cards.length - 1) / cards.length * 1.5, // Adjust for visible cards
        ease: "none"
    });

    return () => {
        ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-dark-950 overflow-hidden relative min-h-screen flex items-center">
        {/* Background Typography */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none opacity-[0.02]">
            <span className="text-[20vw] font-black leading-none text-white block">AI / SYNC</span>
            <span className="text-[20vw] font-black leading-none text-white block">HUMAN</span>
        </div>

        <Container className="relative z-10 w-full h-full flex flex-col md:flex-row items-center gap-12 md:gap-24">
            
            {/* Sticky Left Content */}
            <div className="md:w-1/3 flex-shrink-0">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
                    Mission <br/>
                    <span className="text-brand-500">Control.</span>
                </h2>
                <p className="text-xl text-gray-400 leading-relaxed border-l-2 border-brand-500 pl-6">
                    Why ChinaMenTor? Because volume wins, but quality converts. We give you both.
                </p>
                
                {/* Visual Anchor */}
                <div className="mt-12 w-full aspect-[4/5] bg-gray-800 rounded-lg overflow-hidden relative">
                    <img 
                        src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" 
                        alt="Editor working" 
                        className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 to-transparent"></div>
                </div>
            </div>

            {/* Horizontal Scrolling Cards */}
            <div ref={containerRef} className="md:w-2/3 overflow-hidden">
                <div ref={cardsRef} className="flex gap-8 w-fit pl-4">
                    {cards.map((card, idx) => (
                        <div key={idx} className="w-[80vw] md:w-[400px] h-[500px] bg-dark-900 border border-gray-800 p-10 flex flex-col justify-between group hover:border-brand-500 transition-colors duration-500">
                            <div>
                                <div className="text-brand-500 mb-8 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                                    {card.icon}
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-4 uppercase tracking-tight">{card.title}</h3>
                            </div>
                            <div>
                                <p className="text-lg text-gray-400 leading-relaxed">{card.description}</p>
                                <div className="w-full h-px bg-gray-800 mt-8 group-hover:bg-brand-500 transition-colors"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </Container>
    </section>
  );
};

export default Positioning;