import React from "react";
import { Star, MapPin, Monitor, Users, Award, CalendarDays, ExternalLink } from "lucide-react";
import { Tutor } from "../data";

interface TutorCardProps {
  tutor: Tutor;
  onBookClick: (tutor: Tutor) => void;
  onSelectTutor: (tutor: Tutor) => void;
}

export default function TutorCard({ tutor, onBookClick, onSelectTutor }: TutorCardProps) {
  return (
    <div className="bg-white rounded-[2rem] border-2 border-slate-200 border-b-8 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Visual Top Header Accent */}
      <div className="relative h-44 w-full bg-slate-100 overflow-hidden border-b-2 border-slate-100">
        <img
          referrerPolicy="no-referrer"
          src={tutor.imageUrl}
          alt={tutor.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Tutor Group Badge */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
          {tutor.groupType === "online" || tutor.groupType === "both" ? (
            <span className="bg-rose-500 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
              <Monitor className="h-3 w-3" /> Online Classes
            </span>
          ) : null}
          {tutor.groupType === "personal" || tutor.groupType === "both" ? (
            <span className="bg-emerald-500 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
              <Users className="h-3 w-3" /> Personal Hub
            </span>
          ) : null}
        </div>

        {/* Pricing tag badge in Amber style from Vibrant Palette */}
        <div className="absolute bottom-4 right-4 bg-amber-400 text-slate-900 border-b-4 border-amber-600 font-serif font-black px-3.5 py-1.5 rounded-xl shadow-lg flex items-baseline leading-none">
          <span className="text-xs mr-0.5 font-bold">R</span>
          <span className="text-xl italic">{tutor.hourlyRate}</span>
          <span className="text-[10px] font-sans font-extrabold text-slate-800 ml-1">/hr</span>
        </div>
      </div>

      {/* Tutor Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header row with rating */}
          <div className="flex justify-between items-start gap-2 mb-1.5">
            <h3 
              onClick={() => onSelectTutor(tutor)}
              className="font-serif font-black text-xl text-slate-850 hover:text-rose-500 hover:underline transition-all cursor-pointer leading-tight truncate flex-1"
            >
              {tutor.name}
            </h3>
            {/* Average Rating Stats with star badge */}
            <div className="flex items-center gap-1 bg-amber-100 text-amber-800 px-2 py-1 rounded-xl text-xs font-black shrink-0 border border-amber-200">
              <Star className="h-3.5 w-3.5 fill-amber-500 stroke-amber-500" />
              <span>{tutor.rating.toFixed(2)}</span>
            </div>
          </div>

          {/* Academic Degree subtitle */}
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-sans mb-3 flex items-center gap-1.5">
            <Award className="h-4 w-4 text-rose-500 shrink-0" />
            <span className="truncate">{tutor.degree}</span>
          </div>

          {/* Bio preview */}
          <p className="text-xs text-slate-600 font-sans tracking-wide leading-relaxed mb-4 line-clamp-2">
            "{tutor.bio}"
          </p>

          {/* Dynamic Subject tags */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tutor.subjects.map((sub, idx) => (
              <span
                key={idx}
                className="bg-rose-50 border border-rose-100 text-rose-600 text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-lg"
              >
                {sub}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button Row styled with theme brutal buttons */}
        <div className="grid grid-cols-2 gap-2.5 pt-3.5 border-t border-slate-100">
          <button
            onClick={() => onSelectTutor(tutor)}
            className="flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-3 rounded-xl text-xs tracking-wider uppercase transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Bio Match
          </button>
          
          <button
            onClick={() => onBookClick(tutor)}
            className="flex items-center justify-center gap-1.5 bg-rose-500 hover:bg-rose-600 text-white font-black py-2.5 px-3 rounded-xl text-xs tracking-wider uppercase transition-all shadow-sm active:scale-95 border-b-4 border-rose-700 hover:border-rose-800"
          >
            <CalendarDays className="h-4 w-4" />
            Book Class
          </button>
        </div>
      </div>
    </div>
  );
}
export type { TutorCardProps };
