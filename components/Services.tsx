import React, { useEffect } from 'react';
import { Instagram, Youtube, Twitter, Mic2, MonitorPlay, BarChart3, ArrowUpRight } from 'lucide-react';
import Section from './ui/Section';
import Container from './ui/Container';
import gsap from 'gsap';

const services = [
  {
    icon: <Instagram size={32} />,
    title: "Dynamic Reels",
    desc: "Perfectly timed, visually engaging clips.",
    img: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: <MonitorPlay size={32} />,
    title: "Trend TikToks",
    desc: "Optimized for virality with hooks.",
    img: "https://images.unsplash.com/photo-1596550190715-fe88d52e5988?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: <Mic2 size={32} />,
    title: "Podcast Video",
    desc: "Convert audio gems into visual clips.",
    img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: <Twitter size={32} />,
    title: "Webinar Clips",
    desc: "Insights into bite-sized content.",
    img: "https://images.unsplash.com/photo-1515168816513-48968b5e21d3?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: <MonitorPlay size={32} />,
    title: "Repurposing",
    desc: "Maximize existing content library.",
    img: "https://images.unsplash.com/photo-1603575448360-153f093fd0b9?auto=format&fit=crop&q=80&w=600"
  },
  {
    icon: <BarChart3 size={32} />,
    title: "Engagement",
    desc: "Boost views, followers, and interaction.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600"
  }
];

const Services: React.FC = () => {
  useEffect(() => {
    const cards = document.querySelectorAll('.service-card');
    
    cards.forEach((card, i) => {
        // Entrance animation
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

        // Parallax Effect
        gsap.to(card, {
            y: i % 2 === 0 ? -50 : 50,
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
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter uppercase">
            Ignition <span className="text-brand-500">Sequence</span>
          </h2>
          <p className="text-xl text-gray-500">
            We extract valuable nuggets and polish them into shareable, high-performing assets.
          </p>
        </div>

        <div className="services-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
          {services.map((service, idx) => (
            <div 
                key={idx} 
                className={`service-card relative group overflow-hidden border border-gray-800 bg-dark-900 transition-all duration-500 hover:z-50 ${idx % 2 === 0 ? 'mt-0' : 'lg:mt-12'}`}
            >
                {/* Background Image */}
                <div className="absolute inset-0 bg-gray-900">
                    <img src={service.img} alt={service.title} className="w-full h-full object-cover opacity-30 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700 mix-blend-luminosity" />
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent opacity-90 group-hover:opacity-70 transition-opacity"></div>

                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-end z-10">
                    <div className="absolute top-8 right-8 text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                        <ArrowUpRight size={32} />
                    </div>

                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="text-brand-500 mb-4">{service.icon}</div>
                        <h3 className="text-3xl font-bold text-white mb-2 uppercase tracking-tight">{service.title}</h3>
                        <p className="text-gray-400 text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                            {service.desc}
                        </p>
                    </div>
                </div>

                {/* Border Glow */}
                <div className="absolute inset-0 border-2 border-brand-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Services;