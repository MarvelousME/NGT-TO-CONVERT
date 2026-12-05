import React, { useState, useEffect, useRef } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS, Testimonial } from "../data";

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Group testimonials in chunks of 2 for tablet/desktop, and 1 for mobile
  // But wait, representing them as a continuous scrolling system where we shift active view is smoother,
  // or a index-based sliding viewport of testimonial cards.
  // Let's create an active index, and display a sliding track!
  // A seamless slide transition showing 1 card on small screens, 2 on medium, and 3 on large screens is the absolute peak of craft!
  // To do a fluid sliding track, we can also use responsive flex layout where we translate the track based on current index.
  
  const totalItems = TESTIMONIALS.length;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 4500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex]);

  return (
    <div 
      className="relative w-full overflow-hidden py-4 select-none"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Testimonials Viewport Carousel containing elements */}
      <div className="relative min-h-[300px] flex items-center justify-center">
        {/* Left selector chevron */}
        <button
          onClick={handlePrev}
          className="absolute left-0 z-25 bg-white border-2 border-slate-200 hover:border-rose-400 p-2.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all text-slate-700 hover:text-rose-500 hover:shadow-rose-100 hidden sm:block"
        >
          <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
        </button>

        {/* Dynamic moving list wrapped inside custom view bounds */}
        <div className="w-full max-w-5xl px-0 sm:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* Show two active testimonials in viewport depending on current index */}
            {[0, 1].map((offset) => {
              // Wrap indices around the array size for continuous loop
              const testIndex = (currentIndex + offset) % totalItems;
              const test: Testimonial = TESTIMONIALS[testIndex];

              return (
                <AnimatePresence mode="popLayout" key={test.id + offset}>
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    className={`bg-white rounded-[2rem] p-8 border-2 border-slate-200 border-b-8 flex flex-col justify-between relative shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 transform ${
                      offset === 1 ? "hidden md:flex" : "flex"
                    }`}
                  >
                    {/* Quotation vector sign */}
                    <Quote className="absolute top-6 right-8 h-12 w-12 text-slate-100/80 stroke-[3]" />

                    <div className="relative z-10 space-y-4">
                      {/* Rating highlight stars */}
                      <div>
                        <div className="flex text-amber-400 mb-1.5 gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className="h-4 w-4 fill-amber-400 stroke-none" />
                          ))}
                        </div>
                        <h4 className="font-serif font-black text-[17px] text-slate-800 leading-tight">
                          "{test.title}"
                        </h4>
                      </div>

                      {/* Actual User Review Text */}
                      <p className="text-xs sm:text-sm text-slate-600 font-medium tracking-wide leading-relaxed italic">
                        "{test.quote}"
                      </p>
                    </div>

                    {/* Meta User Data author bar */}
                    <div className="relative z-10 flex items-center gap-3 pt-5 mt-6 border-t border-slate-100 shrink-0">
                      <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-100 border-2 border-emerald-400 shadow-sm shrink-0">
                        <img 
                          src={test.avatarUrl} 
                          alt={test.author} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <p className="font-black text-slate-850 text-xs sm:text-sm uppercase tracking-tight leading-none">
                          {test.author}
                        </p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1.5">
                          {test.age} Years Old &bull; Student Client
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              );
            })}
          </div>
        </div>

        {/* Right selector chevron */}
        <button
          onClick={handleNext}
          className="absolute right-0 z-25 bg-white border-2 border-slate-200 hover:border-rose-400 p-2.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all text-slate-700 hover:text-rose-500 hover:shadow-rose-100 hidden sm:block"
        >
          <ChevronRight className="h-5 w-5 stroke-[2.5]" />
        </button>
      </div>

      {/* Manual Sliding index dots selectors bar */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2.5 transition-all duration-300 rounded-full ${
              currentIndex === i 
                ? "w-8 bg-emerald-500 border border-emerald-400" 
                : "w-2.5 bg-slate-300 hover:bg-slate-400"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
