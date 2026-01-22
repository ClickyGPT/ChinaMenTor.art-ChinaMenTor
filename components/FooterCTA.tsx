import React from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import Button from './ui/Button';
import { Twitter } from 'lucide-react';

const FooterCTA: React.FC = () => {
  return (
    <Section id="cta" className="bg-gradient-to-b from-slate-900 to-slate-950 pt-24 pb-32">
      <Container>
        <div className="max-w-4xl mx-auto text-center bg-slate-800/50 rounded-3xl p-8 md:p-16 border border-slate-700/50 backdrop-blur-xl relative overflow-hidden">
          {/* Decorative blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative z-10">
            Ready to Amplify Your Message?
          </h2>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto relative z-10">
            Stop letting your best content sit idle. Let ChinaMenTor.art turn your long-form assets into a powerful engine for audience growth.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Button size="lg" className="w-full sm:w-auto text-lg shadow-brand-500/20 shadow-xl">
              Book Your Free Strategy Call
            </Button>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              View Our Portfolio
            </Button>
          </div>

          <a href="#" className="inline-flex items-center gap-2 mt-8 text-slate-500 hover:text-brand-400 transition-colors text-sm relative z-10">
            <Twitter size={16} />
            DM us on X/Twitter for quick questions
          </a>
        </div>
        
        <div className="mt-16 text-center text-slate-600 text-sm">
          <p>&copy; {new Date().getFullYear()} ChinaMenTor.art. All rights reserved.</p>
        </div>
      </Container>
    </Section>
  );
};

export default FooterCTA;