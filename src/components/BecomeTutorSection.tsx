import React, { useState } from "react";
import { Check, ClipboardList, TrendingUp, ShieldCheck, Mail, Phone, Award, Clock } from "lucide-react";

export default function BecomeTutorSection() {
  // Income Estimator State
  const [estimateGrade, setEstimateGrade] = useState<"standard" | "inperson" | "tertiary">("standard");
  const [estimateHours, setEstimateHours] = useState<number>(10);

  // Form Submission State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [tutorName, setTutorName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [provinces, setProvinces] = useState<string[]>([]);
  const [subjectsList, setSubjectsList] = useState("");
  const [qualifications, setQualifications] = useState("");

  const getTutorPayoutRate = () => {
    if (estimateGrade === "tertiary") return 350;
    if (estimateGrade === "inperson") return 250;
    return 200; // standard online
  };

  const currentRate = getTutorPayoutRate();
  const biWeeklyIncome = currentRate * estimateHours * 2;
  const monthlyEstimate = currentRate * estimateHours * 4.3;

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorName || !email || !phone) {
      alert("Please fill in your name, email address, and phone number!");
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <div className="space-y-12 pb-16 animate-fade-in">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-emerald-100 text-[#15803d] text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full inline-flex items-center gap-1">
          <Clock className="h-3 w-3" /> Earn Flexibly, Mentor Minds
        </span>
        <h2 className="font-serif font-black text-4xl sm:text-5xl text-slate-800 uppercase italic tracking-tight leading-none">
          Become a NextGen Tutor
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          Join South Africa's fastest-growing private tutor ecosystem. Manage your own schedule, receive regular bi-weekly electronic funds transfers (EFT), and make a real difference to Grade 1–Tertiary learners.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Requirements & Gravity Forms-like Application Form */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] border-2 border-slate-200 p-6 sm:p-8 shadow-md space-y-8">
          
          <div className="space-y-4">
            <h3 className="font-serif font-black text-xl text-slate-800 uppercase italic flex items-center gap-2 border-b-2 border-slate-100 pb-3">
              <ClipboardList className="h-5 w-5 text-emerald-600" /> Educator Application intake
            </h3>
            
            {!formSubmitted ? (
              <form onSubmit={handleApplySubmit} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1 uppercase">Full Name & Surname</label>
                    <input
                      type="text"
                      required
                      value={tutorName}
                      onChange={(e) => setTutorName(e.target.value)}
                      placeholder="e.g., Lindiwe Nkosi"
                      className="w-full bg-slate-50 border-2 border-slate-200 outline-none rounded-xl px-4 py-3 font-semibold focus:border-[#15803d] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1 uppercase">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., lindiwe.nkosi@gmail.com"
                      className="w-full bg-slate-50 border-2 border-slate-200 outline-none rounded-xl px-4 py-3 font-semibold focus:border-[#15803d] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1 uppercase">South African Phone (WhatsApp)</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g., +27 72 345 6789"
                      className="w-full bg-slate-50 border-2 border-slate-200 outline-none rounded-xl px-4 py-3 font-semibold focus:border-[#15803d] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1 uppercase">Academic Focus Subjects</label>
                    <input
                      type="text"
                      required
                      value={subjectsList}
                      onChange={(e) => setSubjectsList(e.target.value)}
                      placeholder="e.g., Pure Mathematics, CAPS Organic Chem"
                      className="w-full bg-slate-50 border-2 border-slate-200 outline-none rounded-xl px-4 py-3 font-semibold focus:border-[#15803d] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1 uppercase">Highest Degree / Qualifications Obtained</label>
                  <textarea
                    rows={2}
                    required
                    value={qualifications}
                    onChange={(e) => setQualifications(e.target.value)}
                    placeholder="e.g., Bachelor of Science in Mathematics (Wits Student, 3rd Year)"
                    className="w-full bg-slate-50 border-2 border-slate-200 outline-none rounded-xl px-4 py-3 font-semibold focus:border-[#15803d] transition-colors"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-2 uppercase">Provinces Served (For Hybrid/In-Person Travel)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {["Gauteng", "Western Cape", "KwaZulu-Natal", "Eastern Cape", "Free State", "Mpumalanga"].map((prov) => {
                      const active = provinces.includes(prov);
                      return (
                        <button
                          key={prov}
                          type="button"
                          onClick={() => {
                            if (active) setProvinces(provinces.filter((p) => p !== prov));
                            else setProvinces([...provinces, prov]);
                          }}
                          className={`py-2 px-3 rounded-lg border font-bold text-center transition-all ${
                            active
                              ? "bg-emerald-50 border-[#15803d] text-[#15803d]"
                              : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                          }`}
                        >
                          {prov}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 flex gap-2">
                  <input type="checkbox" required className="accent-[#15803d] mt-0.5 rounded" id="saceCheck" />
                  <label htmlFor="saceCheck" className="text-[10px] text-slate-600 font-medium">
                    I confirm that I possess a clean police record and am ready to undergo South African ID verified screening. SACE registration is highly preferred for active listings.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#15803d] hover:bg-[#16a34a] text-white py-3.5 rounded-xl text-xs uppercase font-black tracking-wider transition-colors shadow"
                >
                  Submit Tutor Application Form
                </button>

              </form>
            ) : (
              <div className="p-8 text-center space-y-4 bg-emerald-50 border-2 border-emerald-200 rounded-2xl animate-fade-in relative">
                <span className="text-4xl block">🎉</span>
                <h4 className="font-serif font-black text-xl text-[#15803d] uppercase italic">Application Submitted!</h4>
                <p className="text-xs text-slate-600 font-medium max-w-md mx-auto">
                  Thank you <strong>{tutorName}</strong>! Your application has been logged inside FluentCRM with tag <strong>tutor_applicant</strong>. Zuloo Holdings support agents will manually verify your documents and qualifications within a 48h SLA period.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setTutorName("");
                      setEmail("");
                      setPhone("");
                      setSubjectsList("");
                      setQualifications("");
                    }}
                    className="text-amber-600 hover:underline font-extrabold uppercase text-[10px]"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Right Side: Requirements list and Dynamic Income Calculator */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          
          {/* Vetting Checklist Requirements */}
          <div className="bg-white rounded-[2rem] border-2 border-slate-200 p-6 shadow-md space-y-4">
            <h4 className="font-serif font-black text-lg text-slate-800 uppercase italic">Onboarding Requirements</h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium font-sans">
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-[#16a34a] mt-0.5 shrink-0" />
                <span><strong>Certified SA ID / Passport</strong> (and clean background clearance checks)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-[#16a34a] mt-0.5 shrink-0" />
                <span><strong>Academic Transcripts</strong> (University level record or Grade 12 results showing distinctions)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-[#16a34a] mt-0.5 shrink-0" />
                <span><strong>SACE Certificate (Recommended)</strong> - Increases match coordinates by 40%</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-4 w-4 text-[#16a34a] mt-0.5 shrink-0" />
                <span><strong>Ethical Video Training Complete</strong> - Done free on onboarding dashboard</span>
              </li>
            </ul>
          </div>

          {/* Interactive Calculator estimating tutor payouts */}
          <div className="bg-slate-900 rounded-[2rem] p-6 text-white space-y-5 border-b-[8px] border-slate-950 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex gap-2 items-center">
                <TrendingUp className="h-5 w-5 text-amber-300" />
                <h4 className="font-serif font-black text-lg uppercase italic text-amber-300">Income Estimator</h4>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">
                Drag the controls below to check how much you could expect to earn bi-weekly to monthly based on standard payout rates.
              </p>

              {/* Estimate Grade selection */}
              <div className="space-y-2 pt-3">
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Class Format Selection</label>
                <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1.5 rounded-lg border border-white/5 text-[9px] font-bold">
                  <button
                    onClick={() => setEstimateGrade("standard")}
                    className={`py-1.5 rounded uppercase transition-all ${estimateGrade === "standard" ? "bg-[#15803d]" : "text-slate-400"}`}
                  >
                    Online (R200)
                  </button>
                  <button
                    onClick={() => setEstimateGrade("inperson")}
                    className={`py-1.5 rounded uppercase transition-all ${estimateGrade === "inperson" ? "bg-[#15803d]" : "text-slate-400"}`}
                  >
                    In-Person (R250)
                  </button>
                  <button
                    onClick={() => setEstimateGrade("tertiary")}
                    className={`py-1.5 rounded uppercase transition-all ${estimateGrade === "tertiary" ? "bg-[#15803d]" : "text-slate-400"}`}
                  >
                    Varsity (R350)
                  </button>
                </div>
              </div>

              {/* Estimate hours slider */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-baseline">
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Weekly Coaching hours</label>
                  <span className="text-[#16a34a] font-mono font-black text-sm">{estimateHours} hrs / wk</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="40"
                  value={estimateHours}
                  onChange={(e) => setEstimateHours(parseInt(e.target.value))}
                  className="w-full accent-[#16a34a] bg-slate-950 h-1.5 rounded-lg cursor-pointer"
                />
              </div>
            </div>

            {/* Simulated Estimator values */}
            <div className="bg-slate-950 p-4 rounded-xl space-y-3.5 border border-white/5 mt-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-[10px] font-black uppercase text-slate-500">Bi-Weekly Payout</span>
                <span className="font-serif font-black text-white italic">R {biWeeklyIncome}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-slate-500">Estimated Monthly EFT</span>
                <span className="font-serif font-black text-amber-300 italic text-xl">R {monthlyEstimate.toFixed(0)}</span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
