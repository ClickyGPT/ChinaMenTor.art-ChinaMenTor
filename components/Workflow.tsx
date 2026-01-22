import React from 'react';
import Section from './ui/Section';
import Container from './ui/Container';

const steps = [
  {
    number: "01",
    title: "Submit Content",
    desc: "Securely upload your long-form videos, audio files, or provide links."
  },
  {
    number: "02",
    title: "AI Analysis",
    desc: "Our proprietary AI sifts through hours of content to identify high-potential moments and engagement triggers."
  },
  {
    number: "03",
    title: "Human Craft",
    desc: "Expert editors review AI suggestions, add context, graphics, captions, and ensure brand alignment."
  },
  {
    number: "04",
    title: "Feedback Loop",
    desc: "Review clips in your personalized dashboard. Provide feedback directly."
  },
  {
    number: "05",
    title: "Final Delivery",
    desc: "Receive ready-to-publish, platform-optimized files."
  }
];

const Workflow: React.FC = () => {
  return (
    <Section className="relative bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800/30">
      <Container>
        <div className="mb-16 md:text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Simple, Transparent, <span className="text-brand-400">Data-Driven</span>
          </h2>
          <p className="text-slate-400">
            Getting started is effortless. We handle the heavy lifting so you can focus on creating more great content.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-800 -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col lg:items-center text-left lg:text-center group">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700 text-brand-400 font-black text-2xl flex items-center justify-center mb-6 shadow-xl group-hover:border-brand-500 group-hover:bg-brand-500/10 transition-colors duration-300">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Workflow;