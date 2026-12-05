import React, { useState } from "react";
import { Compass, BookOpen, Coins, ShieldCheck, Info, FileText, User, LogIn, LogOut, Flame, ChevronDown, UserCheck } from "lucide-react";
import Logo from "./Logo";

interface HeaderProps {
  onNavChange: (
    tab: "home" | "tutors" | "pricing" | "become-tutor" | "safety" | "about" | "legal" | "dashboard"
  ) => void;
  activeTab: string;
  onOpenLogin: () => void;
  userEmail: string | null;
  onLogout: () => void;
  onOpenTutorRegister: () => void;
}

export default function Header({
  onNavChange,
  activeTab,
  onOpenLogin,
  userEmail,
  onLogout,
  onOpenTutorRegister,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  return (
    <header className="bg-white border-b-4 border-emerald-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Rebranded NextGen Tutors Logo Container */}
          <div className="flex items-center cursor-pointer select-none" onClick={() => onNavChange("home")}>
            <Logo showSlogan={false} />
          </div>

          {/* Desktop Navigation Link Tabs (South African Premium Vetting Style) */}
          <nav className="hidden xl:flex items-center space-x-1">
            <button
              id="nav-home"
              onClick={() => { onNavChange("home"); setMoreDropdownOpen(false); }}
              className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "home"
                  ? "bg-[#15803d] text-white shadow-md active:scale-95"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-[#15803d]"
              }`}
            >
              <Compass className="h-4 w-4" /> Home
            </button>

            <button
              id="nav-tutors"
              onClick={() => { onNavChange("tutors"); setMoreDropdownOpen(false); }}
              className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "tutors"
                  ? "bg-[#15803d] text-white shadow-md active:scale-95"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-[#15803d]"
              }`}
            >
              <BookOpen className="h-4 w-4" /> Find a Tutor
            </button>

            <button
              id="nav-pricing"
              onClick={() => { onNavChange("pricing"); setMoreDropdownOpen(false); }}
              className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "pricing"
                  ? "bg-[#15803d] text-white shadow-md active:scale-95"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-[#15803d]"
              }`}
            >
              <Coins className="h-4 w-4" /> Pricing
            </button>

            <button
              id="nav-become-tutor"
              onClick={() => { onNavChange("become-tutor"); setMoreDropdownOpen(false); }}
              className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "become-tutor"
                  ? "bg-[#15803d] text-white shadow-md active:scale-95"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-[#15803d]"
              }`}
            >
              <UserCheck className="h-4 w-4" /> Become a Tutor
            </button>

            <button
              id="nav-safety"
              onClick={() => { onNavChange("safety"); setMoreDropdownOpen(false); }}
              className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "safety"
                  ? "bg-[#15803d] text-white shadow-md active:scale-95"
                  : "text-slate-600 hover:bg-emerald-50 hover:text-[#15803d]"
              }`}
            >
              <ShieldCheck className="h-4 w-4" /> Safety Guide
            </button>

            {/* Droppable 'More Pages' Navigation section */}
            <div className="relative">
              <button
                id="nav-more-dropdown"
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1 ${
                  activeTab === "about" || activeTab === "legal"
                    ? "bg-[#15803d] text-white"
                    : "text-slate-600 hover:bg-emerald-50 hover:text-[#15803d]"
                }`}
              >
                More <ChevronDown className={`h-3.5 w-3.5 transition-transform ${moreDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {moreDropdownOpen && (
                <div className="absolute top-12 left-0 w-48 bg-white border-2 border-slate-200 rounded-xl shadow-xl py-2 z-50">
                  <button
                    onClick={() => { onNavChange("about"); setMoreDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-black uppercase text-slate-700 hover:bg-emerald-50 hover:text-[#15803d] transition-colors flex items-center gap-2"
                  >
                    <Info className="h-3.5 w-3.5" /> About Us
                  </button>
                  <button
                    onClick={() => { onNavChange("legal"); setMoreDropdownOpen(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-black uppercase text-slate-700 hover:bg-emerald-50 hover:text-[#15803d] transition-colors flex items-center gap-2"
                  >
                    <FileText className="h-3.5 w-3.5" /> Privacy & Terms
                  </button>
                </div>
              )}
            </div>

            <button
              id="nav-dashboard"
              onClick={() => { onNavChange("dashboard"); setMoreDropdownOpen(false); }}
              className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                activeTab === "dashboard"
                  ? "bg-rose-500 text-white shadow-md active:scale-95"
                  : "text-slate-600 hover:bg-rose-50 hover:text-rose-600"
              }`}
            >
              <User className="h-4 w-4" /> Student Desk
            </button>
          </nav>

          {/* Fallback layout for standard medium displays (between md and xl) */}
          <nav className="hidden md:flex xl:hidden items-center space-x-1">
            <button onClick={() => onNavChange("home")} className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase ${activeTab === "home" ? "bg-[#15803d] text-white" : "text-slate-600"}`}>Home</button>
            <button onClick={() => onNavChange("tutors")} className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase ${activeTab === "tutors" ? "bg-[#15803d] text-white" : "text-slate-600"}`}>Tutors</button>
            <button onClick={() => onNavChange("pricing")} className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase ${activeTab === "pricing" ? "bg-[#15803d] text-white" : "text-slate-600"}`}>Pricing</button>
            <button onClick={() => onNavChange("become-tutor")} className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase ${activeTab === "become-tutor" ? "bg-[#15803d] text-white" : "text-slate-600"}`}>Join</button>
            <button onClick={() => onNavChange("safety")} className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase ${activeTab === "safety" ? "bg-[#15803d] text-white" : "text-slate-600"}`}>Safety</button>
            <button onClick={() => onNavChange("about")} className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase ${activeTab === "about" ? "bg-[#15803d] text-white" : "text-slate-600"}`}>About</button>
            <button onClick={() => onNavChange("dashboard")} className={`px-3 py-2 rounded-xl text-[10px] font-black uppercase bg-rose-500 text-white`}>Desk</button>
          </nav>

          {/* Right Area: Session streak badge + User Profile Container */}
          <div className="hidden md:flex items-center gap-4">
            <div className="bg-emerald-50 border border-emerald-100 px-4 py-2 rounded-2xl flex flex-col items-end select-none">
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-600 flex items-center gap-0.5 leading-none">
                <Flame className="h-2.5 w-2.5 fill-emerald-500 stroke-none" /> System Active
              </span>
              <span className="text-sm font-black text-[#15803d] italic leading-none mt-0.5">9 Provinces</span>
            </div>

            {userEmail ? (
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-xs font-black text-slate-800 tracking-tight block max-w-[120px] truncate">{userEmail.split('@')[0]}</p>
                  <button onClick={onLogout} className="text-[10px] font-bold text-rose-500 hover:underline flex items-center justify-end gap-0.5 leading-none ml-auto mt-0.5">
                    <LogOut className="h-2.5 w-2.5" /> Sign out
                  </button>
                </div>
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg border-b-4 border-emerald-800 font-black text-lg select-none">
                  {userEmail.charAt(0).toUpperCase()}
                </div>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-2xl font-black text-xs uppercase tracking-wider shadow-md border-b-4 border-emerald-800 transform select-none active:scale-95 transition-all flex items-center gap-1.5"
              >
                <LogIn className="h-4 w-4" /> Sign In
              </button>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="xl:hidden flex items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drop-down Menu Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-emerald-50 border-t-2 border-emerald-100 px-4 py-4 space-y-2 text-slate-900 font-sans border-b-4 pb-6">
          <button
            onClick={() => { onNavChange("home"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs ${
              activeTab === "home" ? "bg-[#15803d] text-white" : "text-slate-700 hover:bg-emerald-100"
            }`}
          >
            Home Overview
          </button>
          <button
            onClick={() => { onNavChange("tutors"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs ${
              activeTab === "tutors" ? "bg-[#15803d] text-white" : "text-slate-700 hover:bg-emerald-100"
            }`}
          >
            Find a Tutor
          </button>
          <button
            onClick={() => { onNavChange("pricing"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs ${
              activeTab === "pricing" ? "bg-[#15803d] text-white" : "text-slate-700 hover:bg-emerald-100"
            }`}
          >
            Pricing & Packages
          </button>
          <button
            onClick={() => { onNavChange("become-tutor"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs ${
              activeTab === "become-tutor" ? "bg-[#15803d] text-white" : "text-slate-700 hover:bg-emerald-100"
            }`}
          >
            Become a Tutor
          </button>
          <button
            onClick={() => { onNavChange("safety"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs ${
              activeTab === "safety" ? "bg-[#15803d] text-white" : "text-slate-700 hover:bg-emerald-100"
            }`}
          >
            Safety Guide
          </button>
          <button
            onClick={() => { onNavChange("about"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs ${
              activeTab === "about" ? "bg-[#15803d] text-white" : "text-slate-700 hover:bg-emerald-100"
            }`}
          >
            About Us
          </button>
          <button
            onClick={() => { onNavChange("legal"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs ${
              activeTab === "legal" ? "bg-[#15803d] text-white" : "text-slate-700 hover:bg-emerald-100"
            }`}
          >
            Privacy & Terms
          </button>
          <button
            onClick={() => { onNavChange("dashboard"); setMobileMenuOpen(false); }}
            className={`w-full text-left block px-4 py-3 rounded-xl font-black uppercase text-xs bg-rose-500 text-white`}
          >
            Student Desk
          </button>

          <div className="border-t border-emerald-200 pt-4 mt-2">
            {userEmail ? (
              <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-emerald-150">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white border-b-2 border-emerald-800 font-bold">
                    {userEmail.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-700 truncate max-w-[140px]">{userEmail}</span>
                </div>
                <button
                  onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                  className="bg-rose-100 text-rose-600 text-xs px-3 py-1.5 rounded-lg font-black uppercase"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => { onOpenLogin(); setMobileMenuOpen(false); }}
                className="w-full bg-emerald-600 text-white text-center py-3 rounded-xl font-black uppercase text-xs shadow-md border-b-2 border-emerald-800"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
export type { HeaderProps };
