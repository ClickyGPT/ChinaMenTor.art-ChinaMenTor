import React from 'react';
import { Instagram, Youtube, Twitter, Mic2, MonitorPlay, BarChart3, Zap, UserCheck, TrendingUp, Layers, CheckCircle, Video, Mic, Presentation } from 'lucide-react';

export const services = [
  {
    id: 'reels',
    icon: 'Instagram',
    title: "Dynamic Reels",
    desc: "Perfectly timed, visually engaging clips.",
  },
  {
    id: 'tiktoks',
    icon: 'MonitorPlay',
    title: "Trend TikToks",
    desc: "Optimized for virality with hooks.",
  },
  {
    id: 'podcast',
    icon: 'Mic2',
    title: "Podcast Video",
    desc: "Convert audio gems into visual clips.",
  },
  {
    id: 'webinar',
    icon: 'Twitter',
    title: "Webinar Clips",
    desc: "Insights into bite-sized content.",
  },
  {
    id: 'repurposing',
    icon: 'MonitorPlay',
    title: "Repurposing",
    desc: "Maximize existing content library.",
  },
  {
    id: 'engagement',
    icon: 'BarChart3',
    title: "Engagement",
    desc: "Boost views, followers, and interaction.",
  }
];

export const positioningCards = [
  {
    id: 'ai',
    icon: 'Zap',
    title: "AI-Powered",
    description: "Proprietary algorithms scan hours of footage in minutes to find viral hooks."
  },
  {
    id: 'human',
    icon: 'UserCheck',
    title: "Human-Refined",
    description: "Expert editors add the nuance, humor, and pacing AI can't replicate."
  },
  {
    id: 'conversion',
    icon: 'TrendingUp',
    title: "Conversion-First",
    description: "Every clip is engineered to drive clicks, follows, and sales."
  },
  {
    id: 'dashboard',
    icon: 'Layers',
    title: "Dashboard",
    description: "Real-time tracking of your content pipeline and performance metrics."
  },
  {
    id: 'efficiency',
    icon: 'CheckCircle',
    title: "Efficiency",
    description: "Turn one recording session into a month of social content."
  }
];

export const pricingPlans = [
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

export const portfolioCases = [
  {
    id: 'techtalks',
    category: "Podcast Repurposing",
    icon: 'Mic',
    title: "TechTalks Daily",
    original: "2-Hour Deep Dive Episode",
    result: "12 Viral TikToks & Reels",
    stats: "+300% Views",
    description: "We took a dense technical discussion and extracted high-energy debates, adding dynamic captions and b-roll to retain Gen-Z attention.",
    color: "from-purple-600 to-blue-600"
  },
  {
    id: 'growth-summit',
    category: "Webinar Highlights",
    icon: 'Presentation',
    title: "SaaS Growth Summit",
    original: "60-min Product Demo",
    result: "5 LinkedIn Feature Spotlights",
    stats: "45 Qualified Leads",
    description: "Transformed a dry product walkthrough into snappy, problem-solution clips designed specifically for LinkedIn's autoplay feed.",
    color: "from-brand-600 to-emerald-600"
  },
  {
    id: 'startup-journey',
    category: "Founder Vlogs",
    icon: 'Video',
    title: "Startup Journey",
    original: "Weekly Raw Vlogs",
    result: "Daily Instagram Stories",
    stats: "+10k Followers",
    description: "Polished raw camera footage into a cohesive narrative arc, adding sound design and pacing that keeps viewers watching till the end.",
    color: "from-orange-500 to-red-600"
  }
];
