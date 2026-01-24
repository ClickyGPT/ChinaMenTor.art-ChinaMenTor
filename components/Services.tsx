import React, { useEffect } from 'react';
import * as Icons from 'lucide-react';
import Section from './ui/Section';
import Container from './ui/Container';
import Card from './ui/Card';
import gsap from 'gsap';
import { services } from '../data/siteData';

const Services: React.FC = () => {
  useEffect(() => {
    const cards = document.querySelectorAll('.service-card');
    const isMobile = window.innerWidth < 768;
    
    cards.forEach((card, i) => {
        gsap.fromTo(card, 
            { rotationX: 90, opacity: 0, y: 100 },
            { 
                rotationX: 0, 
                opacity: 1, 
                y: 0, 
                duration: 1, 
                delay: i * 0.1, 
                scrollTrigger: {
                    trigger: ".services-grid",
                    start: "top 80%"
                }
            }
        );

        gsap.to(card, {
            y: isMobile ? 0 : (i % 2 === 0 ? -50 : 50),
            ease: "none",
            scrollTrigger: {
                trigger: ".services-grid",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
  }, []);

  return (
    <Section className="bg-dark-950 py-32">
      <Container>
        <div className="text-left mb-24 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter uppercase">
            Key <span className="text-brand-500">Pillars</span>
          </h2>
          <p className="text-xl text-gray-400 font-normal">
            We provide clear, practical advice and fresh ideas designed to simplify content creation while balancing family life.
          </p>
        </div>

        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
          {services.map((service, idx) => {
            const Icon = (Icons as any)[service.icon];
            return (
              <Card 
                  key={service.id} 
                  className={`service-card group ${idx % 2 === 0 ? 'mt-0' : 'lg:mt-12'}`}
                  padding="none"
                  role="region"
                  aria-label={service.title}
              >
                  <div className="relative h-full p-8 flex flex-col justify-end z-10">
                      <div className="absolute top-8 right-8 text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                          <Icons.ArrowUpRight size={32} />
                      </div>

                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          <div className="text-brand-500 mb-6 bg-dark-950 w-16 h-16 flex items-center justify-center rounded-xl border border-gray-800 group-hover:border-brand-500 transition-colors">
                            {Icon && <Icon size={32} />}
                          </div>
                          <h3 className="text-3xl font-bold text-white mb-4 uppercase tracking-tight">{service.title}</h3>
                          <p className="text-gray-400 text-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500 font-normal">
                              {service.desc}
                          </p>
                      </div>
                  </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
};

export default Services;