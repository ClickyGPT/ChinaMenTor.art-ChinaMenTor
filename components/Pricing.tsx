import React, { useState } from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import Button from './ui/Button';
import { Check, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

const plans = [
  {
    id: 'starter',
    name: "Starter",
    description: "Perfect for creators just starting to repurpose content.",
    price: "$997",
    period: "/mo",
    features: [
      "10 High-Impact Short Clips",
      "Basic AI Content Analysis",
      "Human Quality Review",
      "Custom Brand Template",
      "72-Hour Turnaround",
      "1 Revision Round"
    ],
    cta: "Start Basic",
    popular: false
  },
  {
    id: 'growth',
    name: "Growth",
    description: "For brands ready to dominate social feeds daily.",
    price: "$1,997",
    period: "/mo",
    features: [
      "20 Viral-Ready Short Clips",
      "Deep AI Trend Analysis",
      "Senior Editor Polish",
      "Dynamic Captions & B-Roll",
      "48-Hour Turnaround",
      "Unlimited Revisions",
      "Dedicated Account Manager"
    ],
    cta: "Get Growth",
    popular: true
  },
  {
    id: 'scale',
    name: "Scale",
    description: "Full-service content engine for large teams.",
    price: "Custom",
    period: "",
    features: [
      "40+ Clips Per Month",
      "Multi-Platform Strategy",
      "Thumbnail Design Included",
      "Direct Slack Access",
      "24-Hour Priority Delivery",
      "Raw Project Files",
      "White-Label Options"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

const Pricing: React.FC = () => {
  const [expandedPlans, setExpandedPlans] = useState<Record<string, boolean>>({
    growth: true // Growth plan is expanded by default
  });

  const togglePlan = (id: string) => {
    setExpandedPlans(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <Section className="bg-slate-950 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-500/5 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-[128px] pointer-events-none"></div>

      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-slate-400">
            Choose the plan that fits your content volume. No hidden fees, pause or cancel anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start relative z-10">
          {plans.map((plan, idx) => {
            const isExpanded = !!expandedPlans[plan.id];
            
            return (
              <div 
                key={idx} 
                className={`
                  relative p-8 rounded-3xl border transition-all duration-500
                  ${plan.popular 
                    ? 'bg-slate-900/80 border-brand-500 shadow-[0_0_40px_rgba(211,184,166,0.15)] scale-100 lg:scale-105 z-10' 
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                  }
                `}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-500 to-emerald-500 text-black px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                    <Sparkles size={14} /> Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tighter">{plan.name}</h3>
                  <p className="text-slate-400 text-sm h-10">{plan.description}</p>
                </div>

                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-slate-500">{plan.period}</span>
                </div>

                {/* Accordion Toggle */}
                <button 
                  onClick={() => togglePlan(plan.id)}
                  className="w-full flex items-center justify-between py-4 text-brand-500 border-t border-slate-800 hover:text-brand-400 transition-colors group"
                >
                  <span className="text-sm font-bold uppercase tracking-widest">Included Features</span>
                  {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>

                <div className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 mb-8' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <div className="space-y-4 pt-2">
                      {plan.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3">
                          <div className={`mt-1 p-0.5 rounded-full ${plan.popular ? 'bg-brand-500 text-black' : 'bg-slate-800 text-slate-400'}`}>
                            <Check size={12} strokeWidth={3} />
                          </div>
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Button 
                  variant={plan.popular ? 'primary' : 'outline'} 
                  fullWidth 
                  className={plan.popular ? 'shadow-xl' : ''}
                >
                  {plan.cta}
                </Button>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
            <p className="text-slate-500 text-sm">
                Need a custom volume or specific enterprise requirements? <a href="#cta" className="text-brand-400 underline hover:text-brand-300 transition-colors">Let's talk</a>.
            </p>
        </div>
      </Container>
    </Section>
  );
};

export default Pricing;