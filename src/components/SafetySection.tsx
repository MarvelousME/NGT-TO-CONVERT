import React from "react";
import { Shield, Eye, ShieldCheck, Mail, Phone, Lock, Heart, FileDown, AlertTriangle } from "lucide-react";

export default function SafetySection() {
  return (
    <div className="space-y-12 pb-16 animate-fade-in">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-[#15803d]/10 text-[#15803d] text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full inline-flex items-center gap-1">
          <Shield className="h-4 w-4 fill-emerald-100" /> Protected by Zuloo Safeguard™ Systems
        </span>
        <h2 className="font-serif font-black text-4xl sm:text-5xl text-slate-800 uppercase italic tracking-tight leading-none">
          Our Safety & Vetting Code
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          At NextGen Tutors, trust and safety represent more than a checklist. We implement the most rigorous physical verification guidelines in South Africa to look after every household.
        </p>
      </div>

      {/* Verification Badge Detail blocks */}
      <section className="space-y-6">
        <div className="border-b-2 border-slate-100 pb-3">
          <h3 className="font-serif font-black text-2xl text-slate-800 uppercase italic">Verification Badges Breakdown</h3>
          <p className="text-xs text-slate-400 mt-1 uppercase font-bold">Standard listing rule: Tutors with fewer than 3 badges are strictly hidden from public searches</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          
          <div className="bg-white rounded-2xl border-2 border-b-6 border-slate-100 p-5 hover:border-[#15803d] transition-all space-y-3">
            <span className="text-3xl block">✅</span>
            <h4 className="font-serif font-black text-xs uppercase text-slate-800">ID Verified Badge</h4>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              Manual check of SA identity booklet or passport, validated against real-time facial selfie video scanning.
            </p>
          </div>

          <div className="bg-white rounded-2xl border-2 border-b-6 border-slate-100 p-5 hover:border-amber-400 transition-all space-y-3">
            <span className="text-3xl block">👮</span>
            <h4 className="font-serif font-black text-xs uppercase text-slate-800">Background Checked</h4>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              Clean criminal record vetting performed by accredited South African screening agencies and updated annually.
            </p>
          </div>

          <div className="bg-white rounded-2xl border-2 border-b-6 border-slate-100 p-5 hover:border-[#15803d] transition-all space-y-3">
            <span className="text-3xl block">📞</span>
            <h4 className="font-serif font-black text-xs uppercase text-slate-800">Reference Audited</h4>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              Mandatory telephonic checks covering at least 2 professional academic and 1 personal character referral templates.
            </p>
          </div>

          <div className="bg-white rounded-2xl border-2 border-b-6 border-slate-100 p-5 hover:border-amber-400 transition-all space-y-3">
            <span className="text-3xl block">🎓</span>
            <h4 className="font-serif font-black text-xs uppercase text-slate-800">Ethics Complete</h4>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              Completing NextGen's safety and teaching handbook reviews with strict adherence to SACE code guidelines.
            </p>
          </div>

          <div className="bg-white rounded-2xl border-2 border-b-6 border-slate-100 p-5 hover:border-[#15803d] transition-all space-y-3">
            <span className="text-3xl block">🏫</span>
            <h4 className="font-serif font-black text-xs uppercase text-slate-800">Curriculum Trained</h4>
            <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
              Proven competence inside CAPS, Independent Examinations Board (IEB), or Cambridge syllabi categories.
            </p>
          </div>

        </div>
      </section>

      {/* POPIA and parent safeguards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pt-4">
        
        {/* Safe classroom session monitors */}
        <div className="bg-slate-950 text-white rounded-[2rem] p-6 sm:p-8 space-y-6 flex flex-col justify-between border-b-[10px] border-slate-980">
          <div className="space-y-4">
            <div className="flex gap-2 items-center">
              <Eye className="h-6 w-6 text-amber-300" />
              <h4 className="font-serif font-black text-xl italic uppercase text-amber-300">Session Oversight Controls</h4>
            </div>
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              We provide parents with multiple pathways to monitor digital or physical tutoring sessions securely:
            </p>

            <ul className="space-y-4.5 text-xs text-slate-300 font-medium">
              <li className="flex items-start gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-[#15803d] mt-1 shrink-0" />
                <div>
                  <strong className="text-white block uppercase text-[10px] mb-0.5">Parent Silent Observer Mode</strong>
                  Observe online lessons quietly inside the digital lobby with canvas/feed view but with muted microphone & camera.
                </div>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-[#15803d] mt-1 shrink-0" />
                <div>
                  <strong className="text-white block uppercase text-[10px] mb-0.5">Opt-In Audio & Video Recording</strong>
                  Choose whether to record lesson feeds for later revision. Recorded archives are saved securely and never shared.
                </div>
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-[#15803d] mt-1 shrink-0" />
                <div>
                  <strong className="text-white block uppercase text-[10px] mb-0.5">AI Keyword Moderation</strong>
                  Any verbal chat containing sensitive flags (e.g. asking for personal WhatsApp numbers / meeting outside) alerts safety teams.
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-white/5 p-4 rounded-xl border border-white/10 flex gap-2 items-center">
            <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0" />
            <p className="text-[11px] font-bold text-slate-400">
              Emergency Escalation: Parents and students can click "Report Support" in dashboard to invoke our strict 2-hour response SLA.
            </p>
          </div>
        </div>

        {/* POPIA compliance box */}
        <div className="bg-white rounded-[2rem] border-2 border-slate-200 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex gap-2 items-center border-b border-light-200 pb-3">
              <Lock className="h-6 w-6 text-[#15803d]" />
              <h4 className="font-serif font-black text-xl italic uppercase text-slate-800">POPIA Act Compliance</h4>
            </div>
            
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Under the Protections of Personal Information Act (POPIA), South African legislation strictly guards children’s privacy. All learners under 18 years require explicit, signed parental/guardian consent at the checkout or booking screen.
            </p>

            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              We process minimal data coordinates (tutor background records, school grade level, billing invoice references) and never store banking details directly. All transactions are handled securely through localized merchant gateways.
            </p>

            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 space-y-1.5">
              <p className="text-[10px] font-black uppercase text-[#15803d]">Learners Code of Ethics</p>
              <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                Tutors must conduct sessions in visible areas. No in-person lessons can be carried out behind closed doors. Parents must be physically present in the home during local hybrid lessons.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
            <a
              href="mailto:safety@nextgentutors.co.za"
              className="flex-1 bg-slate-900 text-white rounded-xl text-xs py-3 font-black uppercase tracking-wider text-center block transition-colors hover:bg-slate-950"
            >
              Report Safety Incident
            </a>

            <button
              onClick={() => alert("POPIA Parent Consent declaration PDF downloaded successfully!")}
              className="flex items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs py-3 px-4 font-black uppercase transition-all"
            >
              <FileDown className="h-4 w-4" /> Download POPIA PDF
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
