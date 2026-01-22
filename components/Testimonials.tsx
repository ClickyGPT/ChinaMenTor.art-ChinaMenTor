import React, { useState, useEffect } from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import Button from './ui/Button';
import { Star, ChevronLeft, ChevronRight, MessageSquarePlus, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "ChinaMenTor.art transformed our podcast clips. We saw a 300% increase in Instagram Reel views in the first month. The AI cuts are surprisingly accurate, and the human polish makes them perfect.",
    author: "Alex Rivera",
    role: "Host",
    company: "TechTalks Daily"
  },
  {
    id: 2,
    quote: "Finally, a service that gets our brand voice. Their AI-assisted clips cut down our content production time by 75%. I can focus on recording while they handle the distribution assets.",
    author: "Sarah Chen",
    role: "Marketing Director",
    company: "FinTech Startups Inc."
  },
  {
    id: 3,
    quote: "The quality is unmatched. Our YouTube Shorts are now performing better than ever, driving new subscribers to our main channel every single day.",
    author: "Marcus J.",
    role: "Content Creator",
    company: "The Future Lens"
  },
  {
    id: 4,
    quote: "From hours of raw stream content, they consistently pull out the most compelling 30 seconds. Invaluable for our Web3 project's visibility and community engagement.",
    author: "Elena V.",
    role: "Community Lead",
    company: "DeFi Protocol X"
  }
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrent(index);
  };

  return (
    <Section className="bg-slate-900 border-t border-slate-800 py-24">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Results You Can Trust</h2>
          <p className="text-slate-400">Our clients see tangible results – from increased engagement to significant audience growth.</p>
        </div>
        
        {/* Slider Container */}
        <div className="relative max-w-4xl mx-auto bg-slate-950 rounded-3xl border border-slate-800 p-8 md:p-12 shadow-2xl">
            {/* Decorative Icon */}
            <div className="absolute top-8 left-8 text-slate-800 opacity-50">
                <Quote size={64} fill="currentColor" />
            </div>

            {/* Content */}
            <div className="relative z-10 min-h-[250px] flex flex-col justify-center items-center text-center transition-opacity duration-300">
                <div className="flex gap-1 mb-6 text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                
                <p className="text-xl md:text-2xl text-slate-200 mb-8 leading-relaxed italic font-light">
                    "{testimonials[current].quote}"
                </p>

                <div className="flex flex-col items-center">
                    <div className="w-16 h-1 bg-brand-500 rounded-full mb-4"></div>
                    <h4 className="text-lg font-bold text-white">{testimonials[current].author}</h4>
                    <p className="text-sm text-slate-500">
                        {testimonials[current].role}, <span className="text-brand-400">{testimonials[current].company}</span>
                    </p>
                </div>
            </div>

            {/* Controls */}
            <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 hover:bg-brand-500 hover:text-white text-slate-400 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label="Previous testimonial"
            >
                <ChevronLeft size={20} />
            </button>
            <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800 hover:bg-brand-500 hover:text-white text-slate-400 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-brand-500"
                aria-label="Next testimonial"
            >
                <ChevronRight size={20} />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => goToSlide(idx)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === current ? 'bg-brand-500 w-6' : 'bg-slate-700 hover:bg-slate-600'}`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>
        </div>

        {/* User Submission Option */}
        <div className="mt-12 text-center">
            <p className="text-slate-400 text-sm mb-4">Are you a happy client?</p>
            <Button variant="outline" size="sm" className="group">
                <MessageSquarePlus size={16} className="mr-2 group-hover:text-brand-400" />
                Submit Your Story
            </Button>
        </div>

      </Container>
    </Section>
  );
};

export default Testimonials;