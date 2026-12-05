import React, { useState } from "react";
import { CheckCircle2, Calculator, Info, ShieldCheck, ArrowRight, Zap, GraduationCap, Sparkles } from "lucide-react";

export default function PricingSection() {
  const [isAnnualToggle, setIsAnnualToggle] = useState(false); // Compare Commitments Toggle

  // Interactive Calculator State
  const [level, setLevel] = useState<"primary" | "high" | "tertiary">("high");
  const [format, setFormat] = useState<"online" | "inperson">("online");
  const [lessonsPerMonth, setLessonsPerMonth] = useState<number>(4);
  const [commitmentMonths, setCommitmentMonths] = useState<"1-3" | "3-12" | "12+">("1-3");

  // Determine Hourly rate based on specs rules
  const getCalculatedHourlyRate = () => {
    if (level === "tertiary") {
      return 500; // Flat R500 for tertiary
    }

    if (lessonsPerMonth >= 12 || commitmentMonths === "12+") {
      return 300; // Volume discount R300/hr
    }

    if (format === "online") {
      return commitmentMonths === "3-12" ? 300 : 320;
    } else {
      return commitmentMonths === "3-12" ? 320 : 350;
    }
  };

  const getTutorPayout = () => {
    if (level === "tertiary") return 350;
    if (format === "online") return 200;
    return 250; // In-person
  };

  const hourlyRate = getCalculatedHourlyRate();
  const tutorRate = getTutorPayout();
  const monthlyTotal = hourlyRate * lessonsPerMonth;
  const monthlySavings = (level === "tertiary" ? 0 : (format === "online" ? 320 : 350) - hourlyRate) * lessonsPerMonth;

  return (
    <div className="space-y-12 pb-16 animate-fade-in">
      
      {/* Editorial Header Section */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-emerald-100 text-[#15803d] text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full inline-flex items-center gap-1">
          <Sparkles className="h-3 w-3" /> Transparent Pricing Engine
        </span>
        <h2 className="font-serif font-black text-4xl sm:text-5xl text-slate-800 uppercase italic tracking-tight leading-none">
          NextGen Price Vetting
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          Premium academic support doesn't have to carry a premium mark-up. We are positioned below standard agencies like TeachMe2 to put South Africa's best educators within fair reach.
        </p>
      </div>

      {/* Package comparison toggling card grid */}
      <div className="bg-white rounded-[2.5rem] border-2 border-slate-200 p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-30 -mr-10 -mt-10 pointer-events-none" />
        
        {/* Toggle Panel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-100 relative z-10">
          <div>
            <h3 className="font-serif font-black text-xl text-slate-800 uppercase italic">Interactive Rate Board</h3>
            <p className="text-xs text-slate-400 uppercase font-bold mt-1">Select commitment longevity to view custom South African ZAR rates</p>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-100 p-1.5 rounded-2xl shrink-0">
            <button
              onClick={() => setIsAnnualToggle(false)}
              className={`px-4 py-2 text-xs font-black uppercase rounded-xl transition-all ${
                !isAnnualToggle ? "bg-[#15803d] text-white shadow" : "text-slate-600"
              }`}
            >
              1 – 3 Months Plan
            </button>
            <button
              onClick={() => setIsAnnualToggle(true)}
              className={`px-4 py-2 text-xs font-black uppercase rounded-xl transition-all ${
                isAnnualToggle ? "bg-[#15803d] text-white shadow" : "text-slate-600"
              }`}
            >
              3 – 12 Months Longterm
            </button>
          </div>
        </div>

        {/* Dynamic Rates Matrix Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          
          {/* Tier 1: Online Tutoring Card */}
          <div className="border-2 border-slate-200 border-b-8 rounded-3xl p-6 flex flex-col justify-between hover:border-[#15803d] transition-all bg-white">
            <div className="space-y-4">
              <span className="bg-emerald-50 text-[#15803d] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg">
                Online Classroom
              </span>
              <h4 className="font-serif font-black text-2xl text-slate-800 uppercase italic">Grade 1 – 12 Online</h4>
              <p className="text-xs text-slate-500 font-medium">Digital whiteboards, past exam paper training, and instant recording vaults of caps syllabus.</p>
              
              <div className="py-4 border-y border-slate-100 flex items-baseline">
                <span className="text-2xl font-serif font-black text-[#15803d]">R</span>
                <span className="text-5xl font-serif font-black text-[#15803d] italic tracking-tight">
                  {isAnnualToggle ? "300" : "320"}
                </span>
                <span className="text-xs font-bold text-slate-400 ml-1">/ hour</span>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16a34a] shrink-0" /> CAPS / IEB / Cambridge Syllabi
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16a34a] shrink-0" /> Tutor standard rate: R200/hr paid
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16a34a] shrink-0" /> Full recorded session links
                </li>
              </ul>
            </div>
          </div>

          {/* Tier 2: In-Person Tutoring Card */}
          <div className="border-2 border-amber-200 border-b-8 shadow-md rounded-3xl p-6 flex flex-col justify-between hover:border-amber-400 transition-all bg-amber-50/10">
            <div className="space-y-4">
              <span className="bg-amber-100 text-amber-800 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg">
                In-Person At Home
              </span>
              <h4 className="font-serif font-black text-2xl text-slate-800 uppercase italic">Grade 1 – 12 In-Person</h4>
              <p className="text-xs text-slate-500 font-medium">Tutor travels directly to your home in Johannesburg. Safe, direct feedback, physical workflow sheets.</p>
              
              <div className="py-4 border-y border-slate-100 flex items-baseline">
                <span className="text-2xl font-serif font-black text-amber-600">R</span>
                <span className="text-5xl font-serif font-black text-amber-600 italic tracking-tight">
                  {isAnnualToggle ? "320" : "350"}
                </span>
                <span className="text-xs font-bold text-slate-400 ml-1">/ hour</span>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" /> Johannesburg suburbs coverage
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" /> Tutor standard rate: R250/hr paid
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" /> Safe vetted identity screening
                </li>
              </ul>
            </div>
          </div>

          {/* Tier 3: Tertiary Classes */}
          <div className="border-2 border-slate-200 border-b-8 rounded-3xl p-6 flex flex-col justify-between hover:border-[#15803d] transition-all bg-white">
            <div className="space-y-4">
              <span className="bg-indigo-50 text-indigo-700 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg">
                University Core
              </span>
              <h4 className="font-serif font-black text-2xl text-slate-800 uppercase italic">Tertiary Subjects</h4>
              <p className="text-xs text-slate-500 font-medium">Undergraduate engineering, financial accounting, advanced statistics, and computer sciences.</p>
              
              <div className="py-4 border-y border-slate-100 flex items-baseline">
                <span className="text-2xl font-serif font-black text-indigo-600">R</span>
                <span className="text-5xl font-serif font-black text-indigo-600 italic tracking-tight">500</span>
                <span className="text-xs font-bold text-slate-400 ml-1">/ hour</span>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-500 shrink-0" /> Financial math, engineering sciences
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-500 shrink-0" /> Tutor payouts: R350/hr base
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-500 shrink-0" /> Flexible scheduling slots
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Interactive budget simulator panel */}
      <section className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-10 border-b-[12px] border-slate-950 text-white relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-amber-400 text-xs font-black uppercase tracking-widest block">Calculate Your Monthly Commitment</span>
            <h3 className="font-serif font-black text-3xl uppercase italic tracking-tight text-white leading-tight">
              Dynamic Budget Planner
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans font-medium">
              We operate an adjustable billing framework to cover unique family cases. Simulate your exact requirements using our real-time South African plan constructor!
            </p>

            <div className="bg-white/5 p-4 rounded-2xl border border-white/10 space-y-1">
              <p className="text-[10px] font-black uppercase text-amber-300 tracking-wider">Strategic Position Alert</p>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                By ordering <span className="text-white font-black underline">12 sessions or more monthly</span>, you unlock the <span className="text-white font-black">R300 flat rate</span> immediately, bypassed from commitment lengths!
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Inputs Column */}
            <div className="space-y-5">
              
              {/* input 1: grade level */}
              <div>
                <label className="text-[10px] font-black uppercase text-slate-300 tracking-wider block mb-2">Academic Grade Level</label>
                <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1.5 rounded-xl border border-white/5">
                  <button
                    onClick={() => { setLevel("primary"); if(commitmentMonths==="12+") setCommitmentMonths("1-3"); }}
                    className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${level === "primary" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                  >
                    Grade 1-7
                  </button>
                  <button
                    onClick={() => { setLevel("high"); if(commitmentMonths==="12+") setCommitmentMonths("1-3"); }}
                    className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${level === "high" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                  >
                    Grade 8-12
                  </button>
                  <button
                    onClick={() => { setLevel("tertiary"); setCommitmentMonths("1-3"); }}
                    className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${level === "tertiary" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                  >
                    Varsity
                  </button>
                </div>
              </div>

              {/* input 2: Delivery Format */}
              {level !== "tertiary" && (
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-300 tracking-wider block mb-2">Class Delivery Mode</label>
                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-xl border border-white/5">
                    <button
                      onClick={() => setFormat("online")}
                      className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${format === "online" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                    >
                      Online Format
                    </button>
                    <button
                      onClick={() => setFormat("inperson")}
                      className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${format === "inperson" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                    >
                      In-Person (JHB)
                    </button>
                  </div>
                </div>
              )}

              {/* input 3: Commitment duration */}
              {level !== "tertiary" && (
                <div>
                  <label className="text-[10px] font-black uppercase text-slate-300 tracking-wider block mb-1">Longevity Commitment</label>
                  <span className="text-[9px] text-slate-400 font-semibold block mb-2 uppercase">Required to secure matching slots</span>
                  <div className="grid grid-cols-3 gap-2 bg-slate-950 p-1.5 rounded-xl border border-white/5">
                    <button
                      onClick={() => setCommitmentMonths("1-3")}
                      className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${commitmentMonths === "1-3" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                    >
                      1–3 Mos
                    </button>
                    <button
                      onClick={() => setCommitmentMonths("3-12")}
                      className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${commitmentMonths === "3-12" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                    >
                      3–12 Mos
                    </button>
                    <button
                      onClick={() => { setCommitmentMonths("12+"); setLessonsPerMonth(Math.max(12, lessonsPerMonth)); }}
                      className={`py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${commitmentMonths === "12+" ? "bg-[#15803d] text-white" : "text-slate-400"}`}
                    >
                      12+ Mo/Vol
                    </button>
                  </div>
                </div>
              )}

              {/* input 4: Lessons per month */}
              <div>
                <label className="text-[10px] font-black uppercase text-slate-300 tracking-wider block mb-2">
                  Session Intensity: <span className="text-amber-400 font-mono text-xs">{lessonsPerMonth}</span> Lessons / Month
                </label>
                <input
                  type="range"
                  min={commitmentMonths === "12+" ? 12 : 2}
                  max="24"
                  value={lessonsPerMonth}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setLessonsPerMonth(val);
                    if (val < 12 && commitmentMonths === "12+") {
                      setCommitmentMonths("1-3");
                    }
                  }}
                  className="w-full accent-[#16a34a] bg-slate-950 h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[9px] font-bold text-slate-400 mt-1 uppercase">
                  <span>2 hours / mo</span>
                  <span>12 hours / mo (Discount)</span>
                  <span>24 hours / mo</span>
                </div>
              </div>

            </div>

            {/* Results Output Column */}
            <div className="bg-slate-950/70 border-2 border-emerald-900/40 rounded-2xl p-6 h-full flex flex-col justify-between">
              
              <div className="space-y-4">
                <span className="bg-emerald-950 text-emerald-300 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-emerald-900">
                  Calculated Monthly Plan
                </span>

                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-slate-500">Hourly Client Rate</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-slate-300 font-serif font-black text-lg">R</span>
                    <span className="text-3xl font-serif font-black italic text-white tracking-tight">{hourlyRate}</span>
                    <span className="text-slate-500 text-[10px]">/hr</span>
                  </div>
                </div>

                <div className="space-y-1 pt-2">
                  <p className="text-[10px] font-black uppercase text-slate-500">Tutor Standard Payout Rate</p>
                  <p className="text-sm font-semibold text-[#16a34a]">R {tutorRate}/hr Paid to Instructor</p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400">Total / Month</span>
                  <span className="text-3xl font-serif font-black italic text-amber-300">R {monthlyTotal}</span>
                </div>

                {monthlySavings > 0 && (
                  <div className="bg-[#15803d]/20 border border-[#15803d]/40 rounded-xl p-2.5 flex justify-between items-center text-xs">
                    <span className="font-black text-emerald-300 uppercase text-[9px]">Volume Savings:</span>
                    <span className="font-serif font-black text-white italic">R {monthlySavings} Saved</span>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Policies FAQ block details matching SA currency / WordPress standard */}
      <div className="bg-white border-2 border-slate-200 p-8 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-3">
          <h4 className="font-serif font-black text-xl text-slate-800 uppercase italic flex items-center gap-2">
            <Info className="h-5 w-5 text-amber-500 shrink-0" /> Notice Cancellation Rules
          </h4>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            We require 24 hours written notice for any scheduled session cancellation or shifting. If a learner fails to show up or cancels within less than 4 hours, the assigned verified tutor receives 50% of their base lesson payout to compensate for prep coordinates and traveling hours.
          </p>
        </div>
        <div className="space-y-3">
          <h4 className="font-serif font-black text-xl text-slate-800 uppercase italic flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#15803d] shrink-0" /> PayFast Gateway Compliance
          </h4>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            NextGen Tutors does not handle cash payouts directly. All invoicing, parents billing, and bulk package payments are protected securely by our direct **PayFast Gateway integrated endpoints** inside South Africa.
          </p>
        </div>
      </div>
      
    </div>
  );
}
