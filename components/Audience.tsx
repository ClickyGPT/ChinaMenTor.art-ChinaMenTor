import React from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import { CheckCircle2 } from 'lucide-react';

const audiences = [
  {
    title: "Busy Moms",
    desc: "Share your life, tips, and hacks without the burnout."
  },
  {
    title: "Content Coaches",
    desc: "Short form videos for coaches looking to grow."
  },
  {
    title: "Lifestyle Creators",
    desc: "Turn everyday mom moments into viral content."
  },
  {
    title: "Brand Owners",
    desc: "Connect with the powerful mom demographic authentically."
  },
  {
    title: "Aspiring Influencers",
    desc: "Get the proven blueprints to start growing today."
  }
];

const Audience: React.FC = () => {
  return (
    <Section className="bg-slate-950">
      <Container>
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Who We Serve
            </h2>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              ChinaMentor 🌶️ is for any mom who wants to master short-form video. Whether you want to share your story or build a business, we simplify the process.
            </p>
            <div className="grid gap-4">
              {audiences.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="text-brand-500 mt-1 shrink-0" size={20} />
                  <div>
                    <h4 className="text-white font-semibold">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:w-1/2 relative">
             <div className="aspect-square rounded-full bg-gradient-to-tr from-brand-500/20 to-blue-500/20 absolute blur-3xl inset-0"></div>
             <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
                <div className="space-y-4">
                    <div className="h-2 w-20 bg-slate-700 rounded mb-6"></div>
                    <div className="space-y-2">
                        <div className="h-4 w-full bg-slate-800 rounded"></div>
                        <div className="h-4 w-5/6 bg-slate-800 rounded"></div>
                        <div className="h-4 w-4/6 bg-slate-800 rounded"></div>
                    </div>
                    <div className="pt-6 flex gap-4">
                        <div className="h-10 w-10 rounded-full bg-slate-700"></div>
                        <div className="flex-1 space-y-2">
                             <div className="h-3 w-1/3 bg-slate-700 rounded"></div>
                             <div className="h-3 w-1/4 bg-slate-800 rounded"></div>
                        </div>
                    </div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-brand-500 text-slate-900 font-bold px-6 py-4 rounded-xl shadow-lg transform -rotate-3">
                    Mom Life Simplified 🌶️
                </div>
             </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Audience;