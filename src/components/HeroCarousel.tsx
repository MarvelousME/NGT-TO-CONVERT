import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Star, ShieldCheck, Sparkles } from "lucide-react";

interface HeroCarouselProps {
  onSearchClick: () => void;
}

interface Slide {
  id: number;
  highlight: string;
  title: string;
  subtitle: string;
  bgUrl: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    highlight: "100% University Approved Tutors",
    title: "Master Your Toughest Subjects",
    subtitle: "Unlock your absolute academic potential with highly interactive, highly personalized tutoring sessions built for real results.",
    bgUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 2,
    highlight: "Interactive Distance Learning",
    title: "It's Time To Learn Differently",
    subtitle: "Over 50,000 top quality private educators certified to teach Coding, Chemistry, Calculus, Spanish and Academic Composition.",
    bgUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: 3,
    highlight: "100% Love the Lesson Guarantee",
    title: "Voted Best Tutoring Network",
    subtitle: "We guarantee you will be absolutely satisfied with your first learning block, or we cover it. 100% FREE first lesson.",
    bgUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=1200"
  }
];

export default function HeroCarousel({ onSearchClick }: HeroCarouselProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[550px] bg-slate-900 overflow-hidden select-none border-b-8 border-slate-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          {/* Cover background with double glass overlays matching Vibrant Palette */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all filter brightness-[0.75]"
            style={{ backgroundImage: `url(${SLIDES[current].bgUrl})` }}
          />
          {/* Playful neon dynamic light cones matching choice list colorways */}
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-rose-900/60 to-amber-900/35 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent" />
          
          {/* Main Content frame */}
          <div className="absolute inset-x-0 bottom-0 top-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-2xl text-white relative z-10">
              {/* Highlight badge matching theme tags */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-rose-100 hover:bg-rose-200 border-2 border-rose-400 text-rose-600 px-4 py-1.5 rounded-2xl text-[11px] font-black uppercase tracking-wider mb-5 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {SLIDES[current].highlight}
              </motion.div>

              {/* Title display block with heavy serif font */}
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase italic leading-[1.05] mb-4 text-white drop-shadow-md"
              >
                {SLIDES[current].title.split(" ").map((word, idx) => {
                  if (idx === 1 || idx === 3) {
                    return <span key={idx} className="text-amber-400 font-serif italic block sm:inline mr-2">{word}</span>;
                  }
                  return <span key={idx} className="mr-2">{word}</span>;
                })}
              </motion.h1>

              {/* Description text */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-sm sm:text-base text-slate-200 font-bold tracking-wide leading-relaxed mb-8 max-w-xl"
              >
                {SLIDES[current].subtitle}
              </motion.p>

              {/* CTA Action container */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <button
                  onClick={onSearchClick}
                  className="group flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-rose-950/20 active:scale-95 transition-all outline-none border-b-4 border-rose-800"
                >
                  Find Tutor Now
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
                <div className="flex items-center gap-3 py-1.5 px-3 rounded-xl bg-white/10 text-xs font-bold text-amber-300 border border-white/15">
                  <ShieldCheck className="h-4 w-4 stroke-[2.5]" />
                  <span>Verified 100% Satisfaction Rate</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Manual slide indicators (dots) */}
      <div className="absolute bottom-6 right-8 flex gap-3 z-10">
        {SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setCurrent(idx)}
            className={`h-3 rounded-full transition-all duration-300 border border-slate-900 ${
              current === idx ? "w-9 bg-amber-400" : "w-3 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
export type { HeroCarouselProps };
