import React, { useState } from "react";
import * as Icons from "lucide-react";
import { Subject } from "../data";

interface SubjectCardProps {
  key?: string | number;
  subject: Subject;
  onClick: () => void;
}

export default function SubjectCard({ subject, onClick }: SubjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Dynamic Lucide icon lookup
  // If the specified iconName doesn't exist, fallback to Academic GraduationCap
  const IconComponent = (Icons as any)[subject.iconName] || Icons.GraduationCap;

  return (
    <div className="perspective-600 w-full h-44 mb-2">
      <button
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`w-full h-full relative border-2 border-slate-200 border-b-6 rounded-2xl p-5 text-center flex flex-col items-center justify-center transition-all bg-white select-none capitalize ${
          isHovered
            ? "border-[#15803d] shadow-2xl scale-105 z-20"
            : "animate-spin3d"
        }`}
        style={{
          transformStyle: "preserve-3d",
          animationPlayState: isHovered ? "paused" : "running",
          // Reset rotation to neutral face-forward when hovered for perfect reading legibility
          transform: isHovered ? "perspective(600px) rotateY(0deg) translateY(-4px)" : undefined,
        }}
      >
        {/* Popping 3D icon element */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-all duration-300 preserve-3d ${
            isHovered
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200"
              : "bg-slate-100 text-slate-500"
          }`}
          style={{
            // Translate the icon on the Z-axis in 3D direction
            transform: isHovered ? "translateZ(50px) scale(1.15)" : "translateZ(0px)",
          }}
        >
          <IconComponent
            className={`h-7 w-7 stroke-[2.5] ${
              isHovered ? "animate-bounce" : ""
            }`}
          />
        </div>

        {/* Text descriptions */}
        <div
          className="transition-transform duration-300"
          style={{
            transform: isHovered ? "translateZ(25px)" : "translateZ(0px)",
          }}
        >
          <p className="font-extrabold text-xs text-slate-800 uppercase tracking-tight line-clamp-1">{subject.name}</p>
          <p className={`text-[9px] font-bold mt-1 uppercase transition-colors ${isHovered ? "text-[#15803d]" : "text-slate-400"}`}>
            {isHovered ? "Reveal Match Tracks" : "Schedules Active"}
          </p>
        </div>

        {/* Backside helper flare glow */}
        {isHovered && (
          <div className="absolute inset-0 bg-emerald-50/10 pointer-events-none rounded-2xl border border-emerald-300/30 blur-sm -z-10" />
        )}
      </button>
    </div>
  );
}
