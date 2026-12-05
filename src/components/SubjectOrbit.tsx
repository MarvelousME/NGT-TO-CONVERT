import React, { useState, useEffect, useRef } from "react";
import * as Icons from "lucide-react";
import { SUBJECTS, Subject } from "../data";

interface SubjectOrbitProps {
  onSelectSubject: (name: string) => void;
}

export default function SubjectOrbit({ onSelectSubject }: SubjectOrbitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 420 });
  const [angle, setAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // ResizeObserver to calculate real-time fluid boundaries
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width } = entry.contentRect;
        // Keep dynamic aspect ratios matching layout needs
        setDimensions({
          width: width,
          height: Math.max(380, width * 0.42),
        });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Frame tick loop
  useEffect(() => {
    let frameId: number;
    const tick = () => {
      if (!isPaused) {
        setAngle((prev) => (prev + 0.35) % 360);
      }
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused]);

  // Orbit radius metrics
  const isMobile = dimensions.width < 640;
  const isTablet = dimensions.width < 1024;

  const rx = isMobile 
    ? dimensions.width * 0.38 
    : isTablet 
      ? dimensions.width * 0.41 
      : dimensions.width * 0.43;

  const ry = isMobile 
    ? dimensions.width * 0.12 
    : isTablet 
      ? dimensions.width * 0.14 
      : dimensions.width * 0.15;

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;

  // Spacing between node elements
  const angleStep = 360 / SUBJECTS.length;

  return (
    <div 
      ref={containerRef}
      className="relative w-full rounded-[3rem] border-2 border-slate-200 border-b-8 shadow-2xl overflow-hidden select-none p-6 text-center select-none bg-radial from-slate-900 via-slate-950 to-slate-950 text-white"
      style={{ height: dimensions.height }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setHoveredIndex(null);
      }}
    >
      {/* Dynamic Cosmic Backdrops */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-500/10 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-rose-500/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Tilted Star Field or Space Dust Particle background */}
      <div className="absolute inset-0 opacity-25 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full animate-ping" />
        <div className="absolute top-2/3 right-1/3 w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-amber-400 rounded-full" />
        <div className="absolute top-1/3 right-10 w-2 h-2 bg-rose-500 rounded-full blur-sm" />
      </div>

      {/* Orbit Track ring outline rendered as slanted SVG overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
        <ellipse 
          cx={centerX} 
          cy={centerY} 
          rx={rx} 
          ry={ry} 
          fill="none" 
          stroke="rgba(16, 185, 129, 0.18)" 
          strokeWidth="3.5" 
          strokeDasharray="8 6"
          className="animate-[spin_120s_linear_infinite]"
        />
      </svg>

      {/* Central rotating Earth Sphere */}
      <div 
        className="absolute transition-transform duration-300"
        style={{
          left: centerX - (isMobile ? 55 : 80),
          top: centerY - (isMobile ? 55 : 80),
          zIndex: 15,
        }}
      >
        <div 
          className="relative rounded-full flex items-center justify-center pointer-events-none overflow-visible"
          style={{ transform: "rotate(23.5deg)" }}
        >
          {/* Earth Body sphere wrapper */}
          <div className="relative w-28 h-28 sm:w-40 sm:h-40 rounded-full overflow-hidden border border-emerald-500/30 bg-gradient-to-tr from-slate-900 via-emerald-950/70 to-cyan-900 shadow-[0_0_40px_rgba(16,185,129,0.35)] flex items-center">
            {/* Grid meridians and parallels */}
            <div className="absolute inset-0 opacity-25 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:12px_12px]" />
            
            {/* Ambient inner atmosphere shading */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(52,211,153,0.35),transparent_70%)]" />

            {/* Continental seamless rotation loops */}
            <div className="absolute inset-y-0 w-[400%] animate-earth-spin flex transform-gpu">
              {[0, 1, 2, 3].map((offset) => (
                <svg key={offset} className="h-full w-full shrink-0" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Styled customized vector landmasses */}
                  <path d="M12 35 C18 20, 25 21, 35 25 C45 29, 50 18, 62 20 C74 22, 65 35, 75 42 C85 49, 70 65, 58 60 C46 55, 42 75, 30 70 C18 65, 15 50, 12 35 Z" fill="rgba(52, 211, 153, 0.45)" />
                  <path d="M78 28 C82 25, 87 23, 91 29 C95 35, 93 42, 85 40 C77 38, 74 31, 78 28 Z" fill="rgba(52, 211, 153, 0.4)" />
                  <path d="M22 68 C27 65, 32 72, 36 78 C40 84, 31 89, 25 85 C19 81, 17 71, 22 68 Z" fill="rgba(52, 211, 153, 0.35)" />
                </svg>
              ))}
            </div>

            {/* Earth shadow edge */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 mix-blend-multiply pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.15),transparent_50%)]" />
          </div>

          {/* Exterior Glow halos */}
          <div className="absolute inset-0 w-28 h-28 sm:w-40 sm:h-40 rounded-full border border-emerald-400/20 blur-sm animate-pulse pointer-events-none" />
          
          {/* Glowing Label Indicator */}
          <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 bg-slate-900/90 py-1 px-3 border border-emerald-400/40 rounded-full text-[10px] uppercase font-bold tracking-widest text-[#aece61] whitespace-nowrap shadow-lg select-none">
            NextGen Hub Net
          </div>
        </div>
      </div>

      {/* Orbiting Subject Badges */}
      {SUBJECTS.map((sub, index) => {
        // Individual angle offsets mapping sequence
        const currentAngle = angle + index * angleStep;
        const theta = currentAngle * (Math.PI / 180);

        // Calculate positions on slanted ellipses
        const nodeX = centerX + Math.cos(theta) * rx;
        const nodeY = centerY + Math.sin(theta) * ry;

        // Depth parameters: sine angle defines back vs front
        const sinV = Math.sin(theta);
        const isBehind = sinV < 0.05;
        const zIndex = isBehind ? 10 : 30;
        
        // Depth scale scaling rules
        const dScale = isMobile
          ? 0.70 + (sinV + 1) * 0.12 // range: 0.7 -> 0.94
          : 0.82 + (sinV + 1) * 0.16; // range: 0.82 -> 1.14

        // Depth opacity settings
        const dOpacity = isBehind 
          ? 0.55 + (sinV + 1) * 0.15 
          : 1.0;

        // Lucide icon dynamic rendering fallbacks
        const IconComponent = (Icons as any)[sub.iconName] || Icons.GraduationCap;
        const isCurrentlyHovered = hoveredIndex === index;

        return (
          <button
            key={sub.id}
            onClick={() => onSelectSubject(sub.name)}
            onMouseEnter={() => {
              setIsPaused(true);
              setHoveredIndex(index);
            }}
            onMouseLeave={() => {
              setIsPaused(false);
              setHoveredIndex(null);
            }}
            className="absolute rounded-full flex flex-col items-center justify-center transition-all duration-300 filter active:scale-90"
            style={{
              left: nodeX,
              top: nodeY,
              zIndex: isCurrentlyHovered ? 100 : zIndex,
              opacity: isCurrentlyHovered ? 1 : dOpacity,
              transform: `translate(-50%, -50%) scale(${isCurrentlyHovered ? (isMobile ? 1.05 : 1.25) : dScale})`,
              transition: isCurrentlyHovered ? "transform 150ms ease-out, opacity 150ms ease-out" : "none",
            }}
          >
            {/* Glowing circle containing icon */}
            <div 
              className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                isCurrentlyHovered
                  ? "bg-gradient-to-b from-rose-500 to-rose-600 border-rose-300 shadow-[0_0_20px_rgba(239,68,68,0.7)] text-white scale-110"
                  : isBehind
                    ? "bg-slate-800/80 border-slate-700/50 text-slate-400"
                    : "bg-gradient-to-tr from-slate-900 to-teal-950/80 border-emerald-400/50 text-emerald-400 hover:border-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.15)]"
              }`}
            >
              <IconComponent className={`h-5 w-5 sm:h-6 sm:w-6 stroke-[2.3] ${isCurrentlyHovered ? "animate-bounce" : ""}`} />
            </div>

            {/* Glowing Subject Label Pill (Shown full name) */}
            <div 
              className={`mt-2 transition-all duration-300 py-1 px-2.5 sm:px-3 text-[9px] sm:text-xs font-bold rounded-xl border whitespace-nowrap uppercase tracking-wider shadow-lg ${
                isCurrentlyHovered 
                  ? "bg-rose-500 border-rose-400 text-white translate-y-[-2px] scale-105" 
                  : isBehind
                    ? "bg-slate-900/60 border-slate-850/50 text-slate-500"
                    : "bg-slate-900-80 bg-slate-900/80 border-slate-800 text-emerald-300 backdrop-blur-md"
              }`}
            >
              {sub.name}
            </div>

            {/* Micro active details line */}
            {isCurrentlyHovered && (
              <span className="absolute -bottom-5 text-[8px] uppercase tracking-widest font-black text-rose-400 animate-pulse whitespace-nowrap">
                Match Class Now
              </span>
            )}
          </button>
        );
      })}

      {/* Control helpful indicator header tags */}
      <div className="absolute top-4 left-6 text-left hidden sm:block pointer-events-none" style={{ zIndex: 6 }}>
        <p className="text-[10px] font-black uppercase text-rose-500 tracking-widest leading-none">Interactive Hubs</p>
        <p className="text-[11px] text-slate-400 font-semibold tracking-wide mt-1">Hover Node &middot; Click to Match</p>
      </div>

      {/* Total orbits counter footer tag */}
      <div className="absolute bottom-4 right-6 text-right hidden sm:block pointer-events-none" style={{ zIndex: 6 }}>
        <p className="text-[10px] font-black uppercase text-emerald-400 tracking-widest leading-none">Universal Syllabus</p>
        <p className="text-[11px] text-slate-400 font-semibold tracking-wide mt-1">12 Specializations Active</p>
      </div>
    </div>
  );
}
