import React from "react";
import { Info, Target, Heart, Scale, Users, MapPin, Building2, HelpCircle } from "lucide-react";

export default function AboutUsSection() {
  return (
    <div className="space-y-12 pb-16 animate-fade-in">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-emerald-100 text-[#15803d] text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full inline-flex items-center gap-1">
          <Building2 className="h-3 w-3" /> Zuloo Holdings (Pty) Ltd Brand
        </span>
        <h2 className="font-serif font-black text-4xl sm:text-5xl text-slate-800 uppercase italic tracking-tight leading-none">
          Our Vision & Story
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          Operating from our Johannesburg headquarters, NextGen Tutors is building the most inclusive, fair educational support platform for South African families.
        </p>
      </div>

      {/* Core Principles (Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white rounded-3xl border-2 border-b-6 border-slate-200 p-6 space-y-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700">
            <Target className="h-6 w-6" />
          </div>
          <h3 className="font-serif font-black text-xl text-slate-850 uppercase italic leading-none">Our Mission</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium">
            To make exceptional, verified, one-on-one academic support accessible and highly affordable to every Grade 1 – Tertiary learner across South Africa.
          </p>
        </div>

        <div className="bg-white rounded-3xl border-2 border-b-6 border-slate-200 p-6 space-y-4">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-700">
            <Scale className="h-6 w-6" />
          </div>
          <h3 className="font-serif font-black text-xl text-slate-850 uppercase italic leading-none">Core Philosophy</h3>
          <p className="text-xs text-[#15803d] font-bold leading-relaxed font-sans">
            "A struggling learner is not a failing learner. They are simply a learner who hasn't found their matching style." We match patience with qualification.
          </p>
        </div>

        <div className="bg-slate-900 rounded-3xl p-6 space-y-4 text-white border-b-6 border-slate-950">
          <div className="w-12 h-12 bg-[#15803d] rounded-xl flex items-center justify-center text-white">
            <Users className="h-6 w-6" />
          </div>
          <h3 className="font-serif font-black text-xl text-amber-300 uppercase italic leading-none">Inclusive Reach</h3>
          <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium">
            By positioning our prices fairly below premium agencies, we serve South African households that need high-grade tutoring support but work with tight monthly budgets.
          </p>
        </div>

      </div>

      {/* Zuloo Holdings & Relationship with TeachMe2 (Sister Co.) */}
      <section className="bg-emerald-50/40 rounded-[2rem] p-6 sm:p-10 border-2 border-slate-200 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-6">
            <h3 className="font-serif font-black text-2xl uppercase italic text-slate-850 border-b border-slate-200 pb-3">
              Strategic Positioning: TeachMe2 (Sister Co.)
            </h3>
            
            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
              NextGen Tutors is owned by **Zuloo Holdings (Pty) Ltd**. We view premium standard portals like TeachMe2 as our majestic complements, not direct competitors. While TeachMe2 represents high-tier premium national placements, NextGen Tutors captures South Africa's largest underserved budget-conscious households.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed font-sans">
              This sister-company environment allows us to leverage shared operational lessons, robust background screening tools, and high-fidelity curriculum vetting standards while offering South African households fairer, half-priced rates starting from only R300/hour.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-slate-150">
                <MapPin className="h-5 w-5 text-rose-500 shrink-0" />
                <div>
                  <p className="text-xs font-black uppercase text-slate-800">Johannesburg HQ</p>
                  <p className="text-[10px] text-slate-400 font-bold">Launch City Center Coordinates</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white p-3.5 rounded-2xl border border-slate-150">
                <Users className="h-5 w-5 text-[#15803d] shrink-0" />
                <div>
                  <p className="text-xs font-black uppercase text-slate-800">All 9 Provinces</p>
                  <p className="text-[10px] text-slate-400 font-bold">Online Classes Nationwide</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-slate-900 text-white rounded-[2rem] p-6 border-b-[8px] border-slate-950 text-center space-y-4">
            <span className="text-5xl block">📊</span>
            <h4 className="font-serif font-black text-xl text-amber-300 uppercase italic">On Track Metrics</h4>
            <div className="space-y-3 font-sans">
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400">Launch City</p>
                <p className="text-lg font-black uppercase italic text-white leading-none mt-1">Johannesburg</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400">Monthly lesson goal</p>
                <p className="text-lg font-black uppercase italic text-white leading-none mt-1">10,000+ Hours</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-400">Verified Badges Required</p>
                <p className="text-xs font-black text-emerald-400 uppercase leading-none mt-1">SACE + Background Cleared</p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
