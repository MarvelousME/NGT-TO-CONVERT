import React from "react";
import { ShieldAlert, Scale, ScrollText, CheckCircle2, Lock, Landmark } from "lucide-react";

export default function LegalSection() {
  return (
    <div className="space-y-12 pb-16 animate-fade-in text-slate-700">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="bg-slate-100 text-slate-800 text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full inline-flex items-center gap-1 border border-slate-200">
          <ScrollText className="h-3.5 w-3.5" /> Solid SLA Protection Policies
        </span>
        <h2 className="font-serif font-black text-4xl sm:text-5xl text-slate-800 uppercase italic tracking-tight leading-none">
          Terms & POPIA Framework
        </h2>
        <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
          Zuloo Holdings (Pty) Ltd ensures a secure legal framework protecting parents' funds and tutors' professional efforts under strict South African compliance coordinates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Navigation of Legal Titles */}
        <div className="lg:col-span-3 space-y-3 sticky top-28 hidden lg:block">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-1">
            <p className="text-[10px] font-black uppercase text-slate-400">Policy index</p>
            <a href="#provisions" className="block text-xs font-black uppercase text-[#15803d] hover:bg-emerald-50 p-2 rounded-lg transition-colors">1. Platform Provisions</a>
            <a href="#cancellations" className="block text-xs font-black uppercase text-slate-600 hover:bg-slate-50 p-2 rounded-lg transition-colors">2. Cancellation SLA</a>
            <a href="#popia" className="block text-xs font-black uppercase text-slate-600 hover:bg-slate-50 p-2 rounded-lg transition-colors">3. POPIA Privacy Code</a>
            <a href="#fees" className="block text-xs font-black uppercase text-slate-600 hover:bg-slate-50 p-2 rounded-lg transition-colors">4. Fees & EFT payouts</a>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-4 text-center space-y-1.5">
            <Lock className="h-4 w-4 text-amber-300 mx-auto" />
            <p className="text-[10px] font-black uppercase text-amber-300">Merchant Encryption</p>
            <p className="text-[9px] text-slate-400 font-medium leading-relaxed">Secure 3D Secure PayFast credit card & Instant EFT validation guards.</p>
          </div>
        </div>

        {/* Right Side: Beautiful Editorial Legal reading text */}
        <div className="lg:col-span-9 bg-white rounded-[2rem] border-2 border-slate-200 p-6 sm:p-10 shadow-md space-y-8">
          
          {/* Section 1 */}
          <section id="provisions" className="space-y-3 scroll-mt-28">
            <h3 className="font-serif font-black text-lg text-slate-800 uppercase italic flex items-center gap-2 border-b border-slate-100 pb-2">
              <Scale className="h-5 w-5 text-[#15803d]" /> 1. General Services Provision
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
              NextGen Tutors (operated exclusively by Zuloo Holdings (Pty) Ltd, Registration No. 2024/993354/07) acts as a specialized platform coordinating the matching of independent vetted tutors and client families. While we perform rigorous criminal and SACE-level background audits, the direct tutoring contract is held between the active parent and the assigned educator.
            </p>
          </section>

          {/* Section 2 */}
          <section id="cancellations" className="space-y-3 scroll-mt-28">
            <h3 className="font-serif font-black text-lg text-slate-800 uppercase italic flex items-center gap-2 border-b border-slate-100 pb-2">
              <ShieldAlert className="h-5 w-5 text-amber-500" /> 2. Strict Notice Cancellation SLA
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
              To support the professional livelihoods of our academic coaches, we enforce a strict <strong>24-hour session cancellation notification ruleset</strong>:
            </p>
            <ul className="space-y-2 text-xs text-slate-600 font-sans pl-2 border-l-2 border-slate-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span>Notice &gt; 24h: Full session hour credit rolling back to student balance immediately.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span>Notice &lt; 24h: Hour charged; the checked tutor receives 50% payout to defend preparation hours.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span>Notice &lt; 4h: Standard hourly rate fully billed; tutor paid 100% of their base payout amount.</span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id="popia" className="space-y-3 scroll-mt-28">
            <h3 className="font-serif font-black text-lg text-slate-800 uppercase italic flex items-center gap-2 border-b border-slate-100 pb-2">
              <Lock className="h-5 w-5 text-[#15803d]" /> 3. Children Privacy & POPIA Act Declarations
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
              We fully comply with South Africa's Protection of Personal Information Act (Act No. 4 of 2013). We strictly forbid the processing of minors' personal data without explicit signed consent forms submitted by a verified legal parent or guardian.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
              All electronic communications, feedback coordinates, study logs, and facial images are held securely on encrypted cloud databases with strictly limited employee viewing scopes. Minor profiles are never listed in open search results index templates (only tutor profiles are public).
            </p>
          </section>

          {/* Section 4 */}
          <section id="fees" className="space-y-3 scroll-mt-28">
            <h3 className="font-serif font-black text-lg text-slate-800 uppercase italic flex items-center gap-2 border-b border-slate-100 pb-2">
              <Landmark className="h-5 w-5 text-indigo-600" /> 4. Payments, EFT, & Refund Gateway
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans font-medium">
              Billing schedules run monthly in advance via debit coordinate links, Instant EFT, or PayFast credit card tokens. Platform payouts are conducted bi-weekly on alternating Fridays into the tutor's designated South African bank account (FNB, Standard Bank, Capitec, Nedbank, Absa, etc.) directly via electronic bank EFT. Refunds on unused study hour credits are permitted up to 14 days following receipt of payment.
            </p>
          </section>

        </div>

      </div>

    </div>
  );
}
