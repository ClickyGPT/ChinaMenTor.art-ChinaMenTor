import React from 'react';
import Section from './ui/Section';
import Container from './ui/Container';
import Button from './ui/Button';
import { Play, ArrowRight, Video, Mic, Presentation } from 'lucide-react';

const cases = [
  {
    category: "Podcast Repurposing",
    icon: <Mic size={20} className="text-brand-400" />,
    title: "TechTalks Daily",
    original: "2-Hour Deep Dive Episode",
    result: "12 Viral TikToks & Reels",
    stats: "+300% Views",
    description: "We took a dense technical discussion and extracted high-energy debates, adding dynamic captions and b-roll to retain Gen-Z attention.",
    color: "from-purple-600 to-blue-600"
  },
  {
    category: "Webinar Highlights",
    icon: <Presentation size={20} className="text-brand-400" />,
    title: "SaaS Growth Summit",
    original: "60-min Product Demo",
    result: "5 LinkedIn Feature Spotlights",
    stats: "45 Qualified Leads",
    description: "Transformed a dry product walkthrough into snappy, problem-solution clips designed specifically for LinkedIn's autoplay feed.",
    color: "from-brand-600 to-emerald-600"
  },
  {
    category: "Founder Vlogs",
    icon: <Video size={20} className="text-brand-400" />,
    title: "Startup Journey",
    original: "Weekly Raw Vlogs",
    result: "Daily Instagram Stories",
    stats: "+10k Followers",
    description: "Polished raw camera footage into a cohesive narrative arc, adding sound design and pacing that keeps viewers watching till the end.",
    color: "from-orange-500 to-red-600"
  }
];

const Portfolio: React.FC = () => {
  return (
    <Section className="bg-slate-900 border-t border-slate-800">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              See the <span className="text-brand-400">Transformation</span>
            </h2>
            <p className="text-slate-400 text-lg">
              We don't just cut video; we re-engineer it for maximum retention. Check out how we've helped other creators dominate their niche.
            </p>
          </div>
          <Button variant="outline" className="shrink-0 hidden md:flex">
            View Full Portfolio <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((item, idx) => (
            <div key={idx} className="group bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden hover:border-brand-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/10">
              {/* Thumbnail Placeholder */}
              <div className={`h-48 bg-gradient-to-br ${item.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 group-hover:scale-110 transition-transform duration-300 cursor-pointer">
                    <Play fill="currentColor" size={24} className="ml-1" />
                  </div>
                </div>
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur text-xs font-bold text-white px-3 py-1 rounded-full flex items-center gap-2 border border-slate-700">
                  {item.icon}
                  {item.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <span className="text-brand-400 font-bold text-sm bg-brand-400/10 px-2 py-1 rounded border border-brand-400/20">
                    {item.stats}
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4 bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{item.original}</span>
                  <ArrowRight size={14} className="text-brand-500" />
                  <span className="text-white font-medium">{item.result}</span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                <button className="text-brand-400 font-semibold text-sm hover:text-brand-300 flex items-center gap-1 transition-colors">
                  Watch Sample <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 md:hidden flex justify-center">
           <Button variant="outline" fullWidth>
            View Full Portfolio <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default Portfolio;