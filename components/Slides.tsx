import React from 'react';
import { motion } from 'framer-motion';
import SlideContainer from './SlideContainer';
import { ArrowRight, Check, Zap, Lock, BarChart3, Star } from 'lucide-react';

export const SLIDE_METADATA = [
  {
    id: 0,
    category: "FRONT PAGE",
    headline: "INTELLIGENCE REFINED",
    excerpt: "Lumina AI announces a generational breakthrough in cognitive synthesis. Experts calling it the dawn of an entirely new era of human-AI collaboration.",
    date: "EDITION 01 • JAN 2024"
  },
  {
    id: 1,
    category: "THE EDITORIAL",
    headline: "THE NOISE CRISIS",
    excerpt: "The modern workspace has become a battleground for attention. We investigate why context switching is the silent killer of enterprise innovation.",
    date: "EDITION 02 • ANALYSIS"
  },
  {
    id: 2,
    category: "SHIFT REPORT",
    headline: "FROM SEARCH TO FLOW",
    excerpt: "Archive report: The obsolescence of the search bar. Transitioning into an era where knowledge is a continuous stream, not a query.",
    date: "EDITION 03 • EVOLUTION"
  },
  {
    id: 3,
    category: "FEATURE STORY",
    headline: "CORE ARCHITECTURE",
    excerpt: "An inside look at the three pillars: Instant Synthesis, Data Sovereignty, and Predictive Modeling. A system designed to read between the lines.",
    date: "EDITION 04 • TECH"
  },
  {
    id: 4,
    category: "MARKET DATA",
    headline: "QUANTIFIED IMPACT",
    excerpt: "Data verification: Verified reports show 40% velocity increases. Engineering teams are reporting unprecedented levels of flow and documentation speed.",
    date: "EDITION 05 • VERIFIED"
  },
  {
    id: 5,
    category: "BACK PAGE",
    headline: "JOIN THE REVOLUTION",
    excerpt: "The final word. A call to action for the pioneers. Requesting early access to the most significant upgrade in cognition since the printing press.",
    date: "EDITION 06 • CONTACT"
  }
];

// Slide 1: Opening
export const SlideOpening: React.FC = () => (
  <SlideContainer className="items-center justify-center text-center">
    <div className="w-full border-b-2 border-neutral-900 pb-10 mb-10">
        <span className="font-mono text-xs md:text-sm uppercase tracking-[0.4em] text-neutral-400 mb-6 block">Global Headline Event</span>
        <h1 className="text-7xl md:text-[10rem] font-black text-neutral-900 leading-[0.85] tracking-tighter font-serif mb-6 italic">
          INTELLIGENCE<br/>REFINED.
        </h1>
    </div>
    <div className="max-w-2xl mx-auto columns-1 md:columns-2 gap-12 text-left text-neutral-800 text-base md:text-lg leading-relaxed font-serif text-justify border-t border-neutral-200 pt-6">
      <p className="mb-4 first-letter:float-left first-letter:text-6xl first-letter:pr-3 first-letter:font-black first-letter:text-neutral-900 first-letter:leading-none">
        In a move that has stunned the industry, Lumina AI today unveiled its long-awaited synthesis engine. 
        Early tests suggest a radical departure from traditional LLM interactions.
      </p>
      <p className="italic text-neutral-500">
        "We didn't want to build a better chatbot," says the technical director. "We wanted to build an intelligence layer that understands the architecture of human thought."
      </p>
    </div>
  </SlideContainer>
);

// Slide 2: The Problem
export const SlideProblem: React.FC = () => (
  <SlideContainer className="items-start justify-center">
    <div className="w-full flex flex-col md:flex-row gap-16 h-full">
      <div className="hidden md:block w-1/4 border-r-2 border-neutral-900 pr-10 pt-12">
         <h4 className="font-serif font-black text-lg uppercase tracking-tight border-b border-neutral-300 pb-3 mb-6">In This Issue</h4>
         <div className="space-y-4 text-xs font-mono text-neutral-500 uppercase tracking-widest">
            <p className="text-neutral-900 font-bold">• The Cost of Noise</p>
            <p>• Data Maintenance</p>
            <p>• The $450B Loss</p>
            <p>• Mental Entropy</p>
         </div>
      </div>

      <div className="flex-1 pt-4 md:pt-12">
        <h2 className="text-6xl md:text-[6.5rem] font-black font-serif text-neutral-900 mb-10 leading-[0.9]">
          Drowning in <span className="italic font-light text-neutral-500">cacophony.</span>
        </h2>
        <div className="w-40 h-1.5 bg-neutral-900 mb-10"></div>
        <div className="columns-1 md:columns-2 gap-12 text-xl font-serif text-neutral-900 leading-relaxed text-justify">
          <p className="mb-8">
            The modern professional is not working; they are navigating. Global enterprise data suggests that nearly 60% of an engineer's day is spent managing context.
          </p>
          <p className="border-l-4 border-neutral-900 pl-6 italic text-neutral-700">
            "Innovation isn't slow because we lack ideas. It's slow because we lack the silence required to execute them."
          </p>
        </div>
      </div>
    </div>
  </SlideContainer>
);

// Slide 3: The Shift
export const SlideShift: React.FC = () => (
  <SlideContainer>
    <div className="absolute top-4 left-0 w-full flex justify-center">
       <div className="border border-neutral-900 px-6 py-1 font-mono text-[10px] uppercase tracking-[0.2em] bg-white">Comparative Case Study</div>
    </div>

    <div className="flex flex-col md:flex-row w-full h-full mt-16 gap-0">
      <div className="flex-1 md:border-r-2 border-neutral-900 md:pr-16 flex flex-col justify-center relative p-8 md:p-0">
        <div className="absolute top-0 right-4 font-mono text-[10px] uppercase text-neutral-400">Section A: The Past</div>
        <h3 className="text-4xl md:text-6xl font-serif text-neutral-300 mb-6 line-through decoration-neutral-400">Searching.</h3>
        <p className="font-serif text-neutral-500 text-2xl leading-relaxed">
          The era of fragmented silos and manual synthesis. A constant hunt for the needle in the digital haystack.
        </p>
      </div>

      <div className="flex-1 md:pl-16 flex flex-col justify-center p-8 md:p-0 bg-neutral-900 md:bg-transparent text-white md:text-neutral-900">
        <div className="absolute top-0 right-4 md:right-auto md:left-20 font-mono text-[10px] uppercase text-neutral-400">Section B: The Present</div>
        <h3 className="text-6xl md:text-[7rem] font-serif font-black mb-8 italic">Knowing.</h3>
        <p className="font-serif text-3xl leading-snug">
          A persistent intelligence layer. No queries. Just flow. Knowledge as a continuous environmental utility.
        </p>
      </div>
    </div>
  </SlideContainer>
);

// Slide 4: The Product
export const SlideProduct: React.FC = () => (
  <SlideContainer>
    <div className="w-full flex justify-between items-baseline border-b-4 border-neutral-900 pb-4 mb-10 mt-6">
      <h2 className="text-5xl font-serif font-black italic">The Suite</h2>
      <span className="font-mono text-xs tracking-widest text-neutral-400 uppercase">Product Specifications • v1.0</span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t-2 border-l-2 border-neutral-900">
      {[
        { 
          Icon: Zap, 
          title: "Synthesis", 
          glowColor: "rgba(253, 224, 71, 0.15)", // Subtle yellow
          text: "Automated executive briefings from raw data streams. Understanding context at the speed of thought." 
        },
        { 
          Icon: Lock, 
          title: "Sovereignty", 
          glowColor: "rgba(52, 211, 153, 0.15)", // Subtle emerald
          text: "Local-first architecture. Your proprietary data never leaves your environment. True mental privacy." 
        },
        { 
          Icon: BarChart3, 
          title: "Prediction", 
          glowColor: "rgba(139, 92, 246, 0.15)", // Subtle violet
          text: "Anticipate market shifts and engineering bottlenecks before they appear. The future, clarified." 
        }
      ].map((feature, i) => (
        <motion.div 
          key={i} 
          whileHover={{ 
            scale: 1.05, 
            backgroundColor: "#000",
            boxShadow: `0 30px 60px -12px ${feature.glowColor}, 0 18px 36px -18px rgba(0,0,0,0.3)`
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group relative p-10 border-r-2 border-b-2 border-neutral-900 bg-transparent cursor-pointer z-10"
        >
          <div className="mb-8 p-4 border-2 border-neutral-900 inline-block bg-white group-hover:bg-neutral-900 group-hover:border-white/50 transition-colors duration-300">
             <feature.Icon className="w-8 h-8 group-hover:text-white transition-colors duration-300" />
          </div>
          <h3 className="text-2xl font-black font-serif mb-4 uppercase group-hover:text-white transition-colors duration-300">
            {feature.title}
          </h3>
          <p className="font-serif text-neutral-600 leading-relaxed text-justify group-hover:text-neutral-400 transition-colors duration-300">
            {feature.text}
          </p>
        </motion.div>
      ))}
    </div>
  </SlideContainer>
);

// Slide 5: Proof
export const SlideProof: React.FC = () => (
  <SlideContainer className="items-center justify-center text-center">
    <div className="border-[6px] border-double border-neutral-900 p-4 inline-block mb-16 transform -rotate-1">
      <div className="bg-neutral-900 text-white px-10 py-3 uppercase font-mono font-bold tracking-[0.3em] text-sm">
        Verified Performance
      </div>
    </div>
    
    <div className="relative mb-8">
      <h2 className="text-[140px] md:text-[240px] font-black font-serif leading-none text-neutral-900 tracking-tighter italic">
        40%
      </h2>
      <div className="absolute -top-10 -right-10 md:-right-20">
        <Star className="w-16 h-16 md:w-32 md:h-32 text-neutral-900 fill-neutral-900" />
      </div>
    </div>
    
    <div className="max-w-xl mx-auto border-t-2 border-neutral-900 pt-10">
      <p className="font-serif text-3xl italic text-neutral-900 leading-snug">
        "The single greatest measurable impact on engineering velocity we have observed in the last decade."
      </p>
      <p className="font-mono text-xs uppercase text-neutral-400 mt-6 tracking-widest">— Enterprise Audit v2.4</p>
    </div>
  </SlideContainer>
);

// Slide 6: Closing
export const SlideClosing: React.FC = () => (
  <SlideContainer className="items-center justify-center">
    <div className="border-[10px] border-neutral-900 p-12 md:p-24 text-center max-w-4xl bg-white shadow-[30px_30px_0px_0px_rgba(0,0,0,1)] transform hover:scale-[1.01] transition-transform">
      <h2 className="text-5xl md:text-8xl font-black font-serif mb-8 text-neutral-900 leading-tight">
        The Future is <br/><span className="italic">Printed Now.</span>
      </h2>
      <p className="font-serif text-2xl text-neutral-500 mb-12 italic max-w-2xl mx-auto">
        "History is written by those who can synthesize it faster than the rest."
      </p>
      
      <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
        <button className="group relative px-12 py-6 bg-neutral-900 text-white font-mono text-xl font-bold tracking-widest uppercase hover:bg-neutral-800 transition-all flex items-center gap-4">
          Request Early Access
          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
        </button>
        <button className="px-12 py-6 border-2 border-neutral-900 text-neutral-900 font-mono text-xl font-bold tracking-widest uppercase hover:bg-neutral-100 transition-all">
          View Dossier
        </button>
      </div>

      <div className="mt-16 pt-10 border-t border-neutral-200 flex flex-wrap justify-center gap-12 font-mono text-xs text-neutral-400 uppercase tracking-widest">
        <span className="hover:text-neutral-900 cursor-pointer underline underline-offset-4">SECURED_COMMUNICATION</span>
        <span className="hover:text-neutral-900 cursor-pointer underline underline-offset-4">X / LUMINA</span>
        <span className="hover:text-neutral-900 cursor-pointer underline underline-offset-4">PRIVACY_PROTOCOL</span>
      </div>
    </div>
  </SlideContainer>
);