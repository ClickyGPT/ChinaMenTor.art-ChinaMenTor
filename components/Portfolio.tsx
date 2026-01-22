import React from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import Button from './ui/Button';
import Card from './ui/Card';
import * as Icons from 'lucide-react';
import { portfolioCases } from '../data/siteData';

const Portfolio: React.FC = () => {
  return (
    <Section className="bg-slate-900 border-t border-slate-800">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 uppercase tracking-tight">
              See the <span className="text-brand-400">Transformation</span>
            </h2>
            <p className="text-slate-400 text-lg font-normal">
              We don't just cut video; we re-engineer it for maximum retention. Check out how we've helped other creators dominate their niche.
            </p>
          </div>
          <Button variant="outline" className="shrink-0 hidden md:flex">
            View Full Portfolio <Icons.ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioCases.map((item) => {
            const Icon = (Icons as any)[item.icon];
            return (
              <Card 
                key={item.id} 
                className="group !p-0"
                hoverable={true}
              >
                <div className={`h-48 bg-gradient-to-br ${item.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button 
                      className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 group-hover:scale-110 transition-transform duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500"
                      aria-label={`Play showcase for ${item.title}`}
                      role="button"
                    >
                      <Icons.Play fill="currentColor" size={24} className="ml-1" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur text-xs font-bold text-white px-3 py-1 rounded-full flex items-center gap-2 border border-slate-700">
                    {Icon && <Icon size={20} className="text-brand-400" />}
                    {item.category}
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white uppercase tracking-tight">{item.title}</h3>
                    <span className="text-brand-400 font-bold text-sm bg-brand-400/10 px-2 py-1 rounded border border-brand-400/20">
                      {item.stats}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-4 bg-slate-900 p-3 rounded-lg border border-slate-800">
                    <span className="text-slate-400 font-normal">{item.original}</span>
                    <Icons.ArrowRight size={14} className="text-brand-500" aria-hidden="true" />
                    <span className="text-white font-semibold">{item.result}</span>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>

                  <button 
                    className="text-brand-400 font-semibold text-sm hover:text-brand-300 flex items-center gap-1 transition-colors focus:outline-none focus:underline uppercase tracking-widest"
                    aria-label={`Watch sample for ${item.title}`}
                    role="button"
                  >
                    Watch Sample <Icons.ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-10 md:hidden flex justify-center">
           <Button variant="outline" fullWidth>
            View Full Portfolio <Icons.ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default Portfolio;