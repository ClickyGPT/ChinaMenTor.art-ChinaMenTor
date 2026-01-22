import React from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import Button from './ui/Button';
import Card from './ui/Card';
import { Twitter } from 'lucide-react';

const FooterCTA: React.FC = () => {
  return (
    <Section id="cta" size="xl" className="bg-background-primary relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(211,253,80,0.03)_0%,transparent_70%)] pointer-events-none"></div>

      <Container>
        <Card 
          padding="lg" 
          className="max-w-4xl mx-auto text-center bg-background-secondary rounded-[3rem] border-border-strong backdrop-blur-3xl relative overflow-hidden group/container"
          hoverable={false}
        >
          {/* Decorative blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-interactive-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover/container:bg-interactive-primary/20 transition-all duration-1000"></div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-text-primary mb-8 relative z-10 leading-tight tracking-tighter uppercase">
            Ready to Amplify <br/>
            Your <span className="text-interactive-primary">Message?</span>
          </h2>
          <p className="text-lg md:text-xl text-text-secondary mb-12 max-w-2xl mx-auto relative z-10 font-normal leading-relaxed">
            Stop letting your best content sit idle. Let ChinaMenTor.art turn your long-form assets into a powerful engine for audience growth.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 relative z-10">
            <Button 
              size="lg" 
              className="w-full sm:w-auto shadow-interactive-primary/10 hover:animate-glow-pulse"
            >
              Start Your Audit
            </Button>
            
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full sm:w-auto"
            >
              See Portfolio
            </Button>
          </div>

          <a href="#" className="inline-flex items-center gap-2 mt-12 text-text-helper hover:text-interactive-primary transition-all text-sm relative z-10 font-bold uppercase tracking-widest group">
            <Twitter size={16} className="group-hover:rotate-12 transition-transform" />
            DM us on X for quick questions
          </a>
        </Card>
        
        <div className="mt-20 text-center text-text-helper text-xs font-mono tracking-widest uppercase">
          <p>&copy; {new Date().getFullYear()} ChinaMenTor.art // All systems operational</p>
        </div>
      </Container>
    </Section>
  );
};

export default FooterCTA;