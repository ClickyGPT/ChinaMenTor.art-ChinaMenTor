import React from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import Button from './ui/Button';
import { Twitter } from 'lucide-react';

const FooterCTA: React.FC = () => {
  return (
    <Section id="cta" className="bg-dark-950 pt-24 pb-32 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(211,253,80,0.05)_0%,transparent_70%)] pointer-events-none"></div>

      <Container>
        <div className="max-w-4xl mx-auto text-center bg-dark-900 rounded-[3rem] p-8 md:p-20 border border-gray-800 backdrop-blur-3xl relative overflow-hidden group/container">
          {/* Decorative blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover/container:bg-brand-500/20 transition-all duration-1000"></div>

          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 relative z-10 leading-tight tracking-tighter uppercase">
            Ready to Amplify <br/>
            Your <span className="text-brand-500">Message?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto relative z-10 font-light leading-relaxed">
            Stop letting your best content sit idle. Let ChinaMenTor.art turn your long-form assets into a powerful engine for audience growth.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 relative z-10">
            {/* Primary Button with Glow Pulse on hover */}
            <Button 
              size="lg" 
              className="w-full sm:w-auto text-lg shadow-brand-500/20 hover:animate-glow-pulse transition-all duration-300"
            >
              Start Your Audit
            </Button>
            
            {/* Secondary Button with refined secondary logic (from Button.tsx updates) */}
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full sm:w-auto"
            >
              See Portfolio
            </Button>
          </div>

          <a href="#" className="inline-flex items-center gap-2 mt-12 text-gray-500 hover:text-brand-500 transition-all text-sm relative z-10 font-bold uppercase tracking-widest group">
            <Twitter size={16} className="group-hover:rotate-12 transition-transform" />
            DM us on X for quick questions
          </a>
        </div>
        
        <div className="mt-20 text-center text-gray-600 text-xs font-mono tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} ChinaMenTor.art // All systems operational</p>
        </div>
      </Container>
    </Section>
  );
};

export default FooterCTA;