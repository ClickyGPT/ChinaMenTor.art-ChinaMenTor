import { Instagram, Youtube, Twitter, Mic2, MonitorPlay, BarChart3, Zap, UserCheck, TrendingUp, Layers, CheckCircle, Video, Mic, Presentation, Cpu, MousePointer2, ZapOff, Sparkles, Lightbulb, ShoppingBag } from 'lucide-react';

export const services = [
  {
    id: 'quick-tips',
    icon: 'Lightbulb',
    title: "Quick Tips 💡",
    desc: "Actionable advice for your next video. Fresh ideas designed to simplify content creation while balancing family life.",
  },
  {
    id: 'viral-blueprints',
    icon: 'Video',
    title: "Viral Blueprints 📹",
    desc: "Access updated viral strategy blueprints and proven strategies for #viralvideocontentreadytopost.",
  },
  {
    id: 'content-shop',
    icon: 'ShoppingBag',
    title: "Content Shop",
    desc: "Browse content for sale, grab content ready to post, and access easy tutorials to learn new tricks today.",
  },
  {
    id: 'tutorials',
    icon: 'MonitorPlay',
    title: "Mom Moments",
    desc: "Real mom moments and easy tutorials that make content creation relatable and fun for your audience.",
  },
  {
    id: 'ideas',
    icon: 'Zap',
    title: "Content Ideas",
    desc: "Never run out of inspiration. We provide clear, practical advice for daily posting consistency.",
  },
  {
    id: 'community',
    icon: 'UserCheck',
    title: "Join the Fun",
    desc: "Comment and engage with a community of moms who are crushing it on social media just like you.",
  }
];

export const positioningCards = [
  {
    id: 'simple',
    icon: 'Zap',
    title: "Simple Strategies",
    description: "ChinaMentor is dedicated to delivering straightforward tips for moms producing viral short videos."
  },
  {
    id: 'relatable',
    icon: 'UserCheck',
    title: "Relatable Content",
    description: "Our goal is to make mom life easier while ensuring your content remains relatable and effective."
  },
  {
    id: 'success',
    icon: 'TrendingUp',
    title: "Social Success",
    description: "Discover strategies for social media marketing that work for your schedule, not against it."
  },
  {
    id: 'dashboard',
    icon: 'Layers',
    title: "Content Hub",
    description: "All your viral blueprints, tutorials, and ready-to-post assets in one easy-to-access location."
  },
  {
    id: 'balance',
    icon: 'CheckCircle',
    title: "Life Balance",
    description: "Stop stressing over algorithms. Get the simple tricks that let you post, grow, and get back to your family."
  }
];

export const pricingPlans = [
  {
    id: 'starter',
    name: "Busy Mom",
    description: "Perfect for moms starting their content journey.",
    price: "$97",
    period: "/mo",
    features: [
      "5 Viral Content Ideas/Week",
      "Access to Quick Tips Library",
      "Monthly Viral Blueprint",
      "Community Access",
      "Self-Paced Tutorials",
    ],
    cta: "Start Simple",
    popular: false
  },
  {
    id: 'growth',
    name: "Content Queen",
    description: "For moms ready to dominate the feed.",
    price: "$197",
    period: "/mo",
    features: [
      "Daily Viral Hooks & Ideas",
      "Full Viral Blueprint Access",
      "Ready-to-Post Video Assets",
      "Trend Alerts & Updates",
      "Priority Community Support",
      "Content Audit Checklist"
    ],
    cta: "Get the Crown",
    popular: true
  },
  {
    id: 'scale',
    name: "Viral Superstar",
    description: "Direct mentorship for maximum impact.",
    price: "Custom",
    period: "",
    features: [
      "1-on-1 Content Strategy",
      "Personalized Viral Blueprints",
      "Brand Deal Negotiation Tips",
      "Direct Feedback on Drafts",
      "Exclusive Mastermind Group",
      "Done-For-You Editing Options"
    ],
    cta: "Apply Now",
    popular: false
  }
];

export const portfolioCases = [
  {
    id: 'mom-life',
    category: "#RelatableMom",
    icon: 'UserCheck',
    title: "Morning Routine",
    original: "Standard Vlog",
    result: "1.2M Views",
    stats: "+50k Followers",
    description: "Transformed a chaotic morning routine into a hilarious, relatable viral reel using our hook strategy.",
    color: "from-indigo-600 to-violet-600"
  },
  {
    id: 'quick-tips',
    category: "Coaching",
    icon: 'Lightbulb',
    title: "Lunch Packing Hack",
    original: "Simple Tip",
    result: "500k Shares",
    stats: "Viral Trend",
    description: "A 15-second tip turned into a massive trend. Simple editing, maximum relatability.",
    color: "from-emerald-600 to-teal-600"
  },
  {
    id: 'viral-dance',
    category: "Fun & Trends",
    icon: 'Video',
    title: "Mom & Me Dance",
    original: "Living Room Fun",
    result: "Trending Audio",
    stats: "Top 10 Sound",
    description: "Leveraged a trending sound with a unique 'mom life' twist that resonated with millions.",
    color: "from-rose-500 to-orange-600"
  }
];