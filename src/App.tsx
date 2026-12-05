import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";
import SearchForm from "./components/SearchForm";
import TutorCard from "./components/TutorCard";
import { INITIAL_TUTORS, SUBJECTS, TESTIMONIALS, HOTSPOTS, Tutor, Subject, Booking } from "./data";
import { 
  Sparkles, Star, MapPin, Award, BookOpen, Quote, 
  MessageSquare, Send, Calendar, CheckCircle2, ChevronRight,
  Monitor, Users, ExternalLink, Lightbulb, UserCheck, Trash2, 
  PlusCircle, BookMarked, Video, X, Printer, Check, ClipboardCopy, FileText, CheckCircle
} from "lucide-react";

import PricingSection from "./components/PricingSection";
import BecomeTutorSection from "./components/BecomeTutorSection";
import SafetySection from "./components/SafetySection";
import AboutUsSection from "./components/AboutUsSection";
import LegalSection from "./components/LegalSection";
import SubjectCard from "./components/SubjectCard";
import SubjectOrbit from "./components/SubjectOrbit";
import TestimonialSlider from "./components/TestimonialSlider";

export default function App() {
  // Navigation Tabs state
  const [activeTab, setActiveTab] = useState<
    "home" | "tutors" | "pricing" | "become-tutor" | "safety" | "about" | "legal" | "dashboard"
  >("home");

  // Proximity scroll properties for the word FREE
  const freeWordRef = useRef<HTMLSpanElement>(null);
  const [scrollProps, setScrollProps] = useState({ scale: 1, pulseSpeed: 2.0 });

  useEffect(() => {
    const handleScroll = () => {
      if (!freeWordRef.current) return;
      const rect = freeWordRef.current.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = window.innerHeight / 2;
      
      // Compute distance of the center of element relative to center of viewport
      const distance = Math.abs(elementCenter - viewportCenter);
      const maxDistance = window.innerHeight * 0.75;
      
      // Proximity ratio normalized: 0 is far away, 1 is perfectly centered
      const proximity = Math.max(0, 1 - (distance / maxDistance));
      
      // Scale multiplier ranges from 1.0 (far) to 1.8 (centered)
      const glowScale = 1.0 + proximity * 0.8;
      
      // Pulse speed ranges from 3.0s (slow pulse) to 0.35s (blazing fast pulse)
      const pulseSpeed = 3.0 - proximity * 2.65;

      setScrollProps({
        scale: glowScale,
        pulseSpeed: pulseSpeed
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Trigger early check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamic state databases
  const [tutors, setTutors] = useState<Tutor[]>(INITIAL_TUTORS);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "book-1",
      tutorId: "lindiwe-nkosi",
      tutorName: "Lindiwe Nkosi",
      subject: "Mathematics",
      date: "2026-05-24",
      timeSlot: "10:00 AM - 11:00 AM",
      studentName: "Marvin Saunders",
      studentEmail: "marvin.saunders@gmail.com",
      groupType: "online",
      status: "approved",
      price: 320
    },
    {
      id: "book-2",
      tutorId: "priya-govender",
      tutorName: "Priya Govender",
      subject: "Accounting",
      date: "2026-05-26",
      timeSlot: "3:00 PM - 4:00 PM",
      studentName: "Marvin Saunders",
      studentEmail: "marvin.saunders@gmail.com",
      groupType: "online",
      status: "pending",
      price: 320
    }
  ]);

  // Filters State
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>("");
  const [selectedZipcodeFilter, setSelectedZipcodeFilter] = useState<string>("");
  const [selectedGroupTypeFilter, setSelectedGroupTypeFilter] = useState<string>("all");

  // Authentication State
  const [userEmail, setUserEmail] = useState<string | null>("marvin.saunders@gmail.com");
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [loginInputEmail, setLoginInputEmail] = useState<string>("");
  const [loginInputPassword, setLoginInputPassword] = useState<string>("");

  // Modals & Overlays
  const [selectedTutorForDetail, setSelectedTutorForDetail] = useState<Tutor | null>(null);
  const [selectedTutorForBooking, setSelectedTutorForBooking] = useState<Tutor | null>(null);
  
  // Become a Tutor state
  const [showTutorRegisterModal, setShowTutorRegisterModal] = useState<boolean>(false);
  
  // State for Tutor Form
  const [formDataName, setFormDataName] = useState("");
  const [formDataHourly, setFormDataHourly] = useState("35");
  const [formDataDegree, setFormDataDegree] = useState("");
  const [formDataExp, setFormDataExp] = useState("");
  const [formDataBio, setFormDataBio] = useState("");
  const [formDataZip, setFormDataZip] = useState("");
  const [formDataFormat, setFormDataFormat] = useState<"online" | "personal" | "both">("both");
  const [formDataSubjects, setFormDataSubjects] = useState<string[]>([]);
  const [formDataAvatarUrl, setFormDataAvatarUrl] = useState("");
  const [formSuccessMsg, setFormSuccessMsg] = useState("");

  // Booking Form State
  const [bookingDate, setBookingDate] = useState("2026-05-25");
  const [bookingSlot, setBookingSlot] = useState("");
  const [bookingGroupType, setBookingGroupType] = useState<"online" | "personal">("online");
  const [bookingStudentName, setBookingStudentName] = useState("Marvin Saunders");
  const [bookingStudentEmail, setBookingStudentEmail] = useState("marvin.saunders@gmail.com");
  const [bookingSuccessMode, setBookingSuccessMode] = useState(false);

  // AI Advisor Chat State
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "advisor"; text: string }[]>([
    {
      role: "advisor",
      text: "Hi! I am the NextGen AI Matchmaker & Study Companion. Tell me what subject you need help with (Mathematics, Physical Sciences, Accounting, English) or ask me to match you with our top certified South African tutors!"
    }
  ]);
  const [messageInput, setMessageInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Interactive Play Classroom simulation
  const [activeClassroomSession, setActiveClassroomSession] = useState<Booking | null>(null);
  const [drawnPoints, setDrawnPoints] = useState<{ x: number; y: number }[]>([]);
  const [classroomMessages, setClassroomMessages] = useState<{ sender: string; text: string }[]>([
    { sender: "Tutor", text: "Welcome to your trial classroom session! Feel free to sketch on our interactive learning whiteboard below." }
  ]);
  const [classInputMsg, setClassInputMsg] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Map Hotspot state
  const [activeHotspotAlert, setActiveHotspotAlert] = useState<{ label: string; count: string } | null>(null);

  // Active guide/news reading article state
  const [activeArticle, setActiveArticle] = useState<{ title: string; date: string; content: string; author: string } | null>(null);

  // Automated layout hooks
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, isChatLoading]);

  // Handle Search Triggered
  const handleSearchTriggered = (filters: { subject: string; zipcode: string; groupType: string }) => {
    setSelectedSubjectFilter(filters.subject);
    setSelectedZipcodeFilter(filters.zipcode);
    setSelectedGroupTypeFilter(filters.groupType);
    setActiveTab("tutors");
  };

  // Filter tutors list in real-time
  const matchedTutors = tutors.filter((tutor) => {
    const matchSubject = selectedSubjectFilter
      ? tutor.subjects.some(sub => sub.toLowerCase().includes(selectedSubjectFilter.toLowerCase()))
      : true;
    const matchZip = selectedZipcodeFilter
      ? tutor.zipcode === selectedZipcodeFilter
      : true;
    const matchGroup = selectedGroupTypeFilter === "all"
      ? true
      : selectedGroupTypeFilter === "online"
      ? tutor.groupType === "online" || tutor.groupType === "both"
      : tutor.groupType === "personal" || tutor.groupType === "both";

    return matchSubject && matchZip && matchGroup;
  });

  const subjectsList = Array.from(new Set(tutors.flatMap(t => t.subjects))) as string[];

  // Perform Booking Addition
  const handleConfirmNewBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTutorForBooking) return;
    if (!bookingSlot) {
      alert("Please select an available session time slot to continue!");
      return;
    }

    const newBooking: Booking = {
      id: `book-${Date.now()}`,
      tutorId: selectedTutorForBooking.id,
      tutorName: selectedTutorForBooking.name,
      subject: selectedTutorForBooking.subjects[0] || "General Academic Support",
      date: bookingDate,
      timeSlot: bookingSlot,
      studentName: bookingStudentName || "Guest",
      studentEmail: bookingStudentEmail || "guest@example.com",
      groupType: bookingGroupType,
      status: "approved", // instantly approved to give immediate gratification
      price: selectedTutorForBooking.hourlyRate
    };

    setBookings([newBooking, ...bookings]);
    setBookingSuccessMode(true);
    setTimeout(() => {
      setBookingSuccessMode(false);
      setSelectedTutorForBooking(null);
      // Auto routing to User student dashboard to review active bookings
      setActiveTab("dashboard");
    }, 2000);
  };

  // Cancel Booking
  const handleCancelBooking = (bookingId: string) => {
    if (confirm("Are you sure you want to cancel this scheduled tutoring lesson?")) {
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: "cancelled" as const } : b));
    }
  };

  // Submit AI message to node sever endpoint
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const userText = messageInput;
    setMessageInput("");
    setChatMessages(prev => [...prev, { role: "user", text: userText }]);
    setIsChatLoading(true);

    try {
      const historyFormatted = chatMessages.map(m => ({
        role: m.role === "user" ? "user" : "model",
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: historyFormatted
        })
      });

      if (!res.ok) throw new Error("Server communication fault");
      const data = await res.json();
      setChatMessages(prev => [...prev, { role: "advisor", text: data.text }]);
    } catch (err) {
      console.error(err);
      // Local dynamic companion fallback reply for offline compatibility
      let responseText = "Hi! Let me look into that subject matching for you. We recommend scheduling a trial class.";
      const low = userText.toLowerCase();
      if (low.includes("chem") || low.includes("chemistry")) {
        responseText = "Matching: **Taylor Jones** ($34/hr) is our prime coordinator for Applied Chemistry and has a perfect feedback score. Feel free to book an active slot!";
      } else if (low.includes("math") || low.includes("calculus") || low.includes("algebra")) {
        responseText = "For Advanced Math, **Marcus Chen** ($40/hr) is an absolute master of Calculus, Physics, and mechanics. You can book a session directly via their card on the page.";
      } else if (low.includes("coding") || low.includes("programming") || low.includes("react")) {
        responseText = "I recommend matching with **Taylor Jones** ($34/hr) or **Marcus Chen** ($40/hr). Taylor handles web design and React, while Marcus is specialized in Python analysis tools!";
      } else if (low.includes("spanish") || low.includes("spanish tutoring")) {
        responseText = "Meet developer and architect **Sharon Brown** ($30/hr). Fluent is Spanish and loves European architectural history!";
      }
      setChatMessages(prev => [...prev, { role: "advisor", text: responseText }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Quick Chat Suggestion Trigger
  const triggerQuickTopic = (suggestWord: string) => {
    setMessageInput(suggestWord);
    setTimeout(() => {
      const btn = document.getElementById("chat-submit-btn");
      btn?.click();
    }, 100);
  };

  // Submit become tutor form
  const handleBecomeTutorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDataName || !formDataDegree || !formDataSubjects.length) {
      alert("Please fill in Name, Degree and select at least one core subject chip!");
      return;
    }

    const newTutor: Tutor = {
      id: `tutor-${Date.now()}`,
      name: formDataName,
      imageUrl: formDataAvatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=300",
      rating: 5.0,
      reviewsCount: 1,
      subjects: formDataSubjects,
      hourlyRate: parseInt(formDataHourly) || 350,
      groupType: formDataFormat,
      bio: formDataBio || "Enthusiastic new certified NextGen platform educator ready to help students master goals.",
      degree: formDataDegree,
      expertise: formDataExp || `${formDataSubjects.join(", ")} core coaching`,
      zipcode: formDataZip || "10001",
      availability: {
        "Monday": ["9:00 AM - 10:00 AM", "3:00 PM - 4:00 PM"],
        "Thursday": ["11:00 AM - 12:00 PM", "5:00 PM - 6:00 PM"],
      }
    };

    setTutors([newTutor, ...tutors]);
    setFormSuccessMsg(`Congratulations ${formDataName}! Your profile has been listed live and is now active inside the Tutors directory!`);
    
    // reset form fields
    setTimeout(() => {
      setFormSuccessMsg("");
      setShowTutorRegisterModal(false);
      // clean values
      setFormDataName("");
      setFormDataSubjects([]);
      setFormDataDegree("");
      setFormDataExp("");
      setFormDataBio("");
      setFormDataZip("");
      // redirect
      setActiveTab("tutors");
    }, 2500);
  };

  // Toggle dynamic subjects selection
  const toggleFormSubjectChip = (sub: string) => {
    if (formDataSubjects.includes(sub)) {
      setFormDataSubjects(formDataSubjects.filter(item => item !== sub));
    } else {
      setFormDataSubjects([...formDataSubjects, sub]);
    }
  };

  // Simulate active drawing on the digital whiteboard
  const handleWhiteboardClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setDrawnPoints([...drawnPoints, { x, y }]);
  };

  useEffect(() => {
    if (activeClassroomSession) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      
      // Clear
      ctx.clearRect(0, 0, 400, 200);
      
      // Draw simulated grid
      ctx.strokeStyle = "#f1f5f9";
      ctx.lineWidth = 1;
      for (let i = 0; i < 400; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 200);
        ctx.stroke();
      }
      for (let j = 0; j < 200; j += 20) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(400, j);
        ctx.stroke();
      }

      // Draw points
      ctx.fillStyle = "#f43f5e";
      drawnPoints.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 6, 0, 2 * Math.PI);
        ctx.fill();
      });

      // Join points with red highlighter line
      if (drawnPoints.length > 1) {
        ctx.strokeStyle = "#fb923c";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(drawnPoints[0].x, drawnPoints[0].y);
        for (let idx = 1; idx < drawnPoints.length; idx++) {
          ctx.lineTo(drawnPoints[idx].x, drawnPoints[idx].y);
        }
        ctx.stroke();
      }
    }
  }, [drawnPoints, activeClassroomSession]);

  const handleSendClassMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classInputMsg.trim()) return;
    
    setClassroomMessages(prev => [...prev, { sender: "You", text: classInputMsg }]);
    setClassInputMsg("");
    
    // Simulate auto reply from tutor
    setTimeout(() => {
      setClassroomMessages(prev => [...prev, { sender: "Tutor", text: "Great drawing! Let's review standard geometry formula rules based on that outline." }]);
    }, 1200);
  };

  // Perform quick automated student setup
  const triggerAutoLoginStr = () => {
    setUserEmail("marvin.saunders@gmail.com");
    setShowLoginModal(false);
  };

  return (
    <div className="bg-amber-50/20 min-h-screen font-sans text-slate-900 select-none pb-12 flex flex-col">
      {/* 1. Header Integration */}
      <Header
        onNavChange={(tab) => setActiveTab(tab)}
        activeTab={activeTab}
        onOpenLogin={() => {
          setLoginInputEmail("marvin.saunders@gmail.com");
          setShowLoginModal(true);
        }}
        userEmail={userEmail}
        onLogout={() => setUserEmail(null)}
        onOpenTutorRegister={() => setShowTutorRegisterModal(true)}
      />

      {/* Edge-to-Edge Hero Banner segment when HOME tab is active */}
      {activeTab === "home" && (
        <div className="w-full border-b border-slate-200 shadow-lg">
          <HeroCarousel onSearchClick={() => setActiveTab("tutors")} />
        </div>
      )}

      {/* Main Tab Render Views */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* ================= tab 1: HOME OVERVIEW ================= */}
        {activeTab === "home" && (
          <div className="space-y-12 animate-fade-in">
            {/* Smart search coordinates box */}
            <SearchForm 
              onSearch={handleSearchTriggered} 
              subjectsList={subjectsList} 
            />

            {/* Guarantee Promotion section (WordPress design layout themed with NextGen Brand Colors) */}
            <section className="space-y-6">
              <div>
                <span className="text-[#aece61] text-xs font-black uppercase tracking-widest block mb-1">Useful Information</span>
                <h3 className="font-serif font-black text-2xl sm:text-3xl text-slate-800 uppercase italic tracking-tight">
                  100% Guarantee & Support Program
                </h3>
              </div>

              <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border-2 border-slate-200 border-b-8 shadow-xl flex flex-col lg:flex-row items-stretch gap-8 relative overflow-hidden">
                {/* Blobs background */}
                <div className="absolute w-72 h-72 bg-emerald-200 rounded-full blur-3xl opacity-20 -top-10 -left-10" />
                <div className="absolute w-72 h-72 bg-amber-200 rounded-full blur-3xl opacity-25 -bottom-10 -right-10" />
                
                <div className="flex-1 relative z-10 space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-emerald-600 text-xs font-black uppercase tracking-widest block">All Tutors are Guaranteed by Us</span>
                    <h2 className="font-serif font-black text-3xl text-slate-800 uppercase italic tracking-tight leading-none">
                      Your Academic Peace of Mind
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 font-bold leading-relaxed">
                      We pair professional, vetted, and talented tutors from all over South Africa with learners striving for excellence. Every session aligns with CAPS & IEB curriculums to optimize final marks.
                    </p>
                  </div>

                  {/* 3 Pillars matching WordPress styling pointers */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 xl:gap-6 pt-4">
                    {/* Pillar 1 */}
                    <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-200/60 hover:border-[#aece61] transition-colors flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-2xl block mb-1">🎓</span>
                        <h4 className="font-black text-slate-800 text-xs uppercase tracking-tight">Professional Tutors</h4>
                        <p className="text-[10px] text-slate-500 font-bold leading-normal">
                          Subject experts vetted with identity, police clearance status, & academic track record checks.
                        </p>
                      </div>
                      <span className="text-[10px] uppercase font-black text-[#aece61] mt-3 block">Certified Hub &bull;</span>
                    </div>

                    {/* Pillar 2 */}
                    <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-200/60 hover:border-emerald-400 transition-colors flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-2xl block mb-1">📈</span>
                        <h4 className="font-black text-slate-800 text-xs uppercase tracking-tight">Real Results Only</h4>
                        <p className="text-[10px] text-slate-500 font-bold leading-normal">
                          Custom tailored assessment modules focused strictly on boosting student marks and test confidence.
                        </p>
                      </div>
                      <span className="text-[10px] uppercase font-black text-emerald-500 mt-3 block">100% Focused &bull;</span>
                    </div>

                    {/* Pillar 3 */}
                    <div className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-200/60 hover:border-rose-400 transition-colors flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-2xl block mb-1">🏛️</span>
                        <h4 className="font-black text-slate-800 text-xs uppercase tracking-tight">University Approved</h4>
                        <p className="text-[10px] text-slate-500 font-bold leading-normal">
                          Methods fully aligned with Matric certificate guidelines to unlock placement at top global universities.
                        </p>
                      </div>
                      <span className="text-[10px] uppercase font-black text-rose-500 mt-3 block">Matric Ready &bull;</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button 
                      onClick={() => setActiveTab("tutors")}
                      className="bg-slate-900 hover:bg-slate-850 text-white font-black px-8 py-3.5 rounded-2xl shadow-lg active:scale-95 transition-all text-xs uppercase tracking-wider border-b-4 border-slate-950"
                    >
                      Find Certified Tutor
                    </button>
                  </div>
                </div>

                {/* Love the Lesson Or It's Free black card block */}
                <div className="w-full lg:w-96 shrink-0 relative z-10 flex flex-col justify-center">
                  <div className="bg-slate-900 text-white rounded-[2rem] p-8 shadow-2xl relative w-full border-b-[10px] border-slate-950 h-full flex flex-col justify-between space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        <div className="w-10 h-10 rounded-full border-2 border-slate-950 bg-[#aece61] font-bold text-center flex items-center justify-center text-xs text-slate-900 select-none">B</div>
                        <div className="w-10 h-10 rounded-full border-2 border-slate-950 bg-rose-500 font-bold text-center flex items-center justify-center text-xs text-white select-none">W</div>
                        <div className="w-10 h-10 rounded-full border-2 border-slate-950 bg-emerald-500 font-bold text-center flex items-center justify-center text-xs text-white select-none">P</div>
                      </div>
                      <span className="bg-[#aece61] text-slate-900 font-black px-3 py-1 rounded-xl text-[10px] uppercase tracking-wider">SmartHead Program</span>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-serif font-black text-3xl italic text-[#aece61] leading-none block">
                        Love the Lesson
                      </h4>
                      <h4 className="font-serif font-black text-2xl italic text-white leading-none block pb-2">
                        Or It’s <span className="underline decoration-rose-500 decoration-wavy">FREE</span>
                      </h4>
                      
                      <div className="p-3 bg-emerald-950/40 border border-emerald-500/20 rounded-xl">
                        <p className="text-xs text-emerald-300 font-bold tracking-wide italic">
                          * We guarantee that you’ll be satisfied with your first lesson. If not, we will match another tutor or give a complete refund!
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                      <span>Ref Code: NEXTGEN100</span>
                      <span className="font-black text-[#aece61] uppercase tracking-wider animate-pulse">Standard Plan</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Trending Active Curriculums / Topics Bento blocks */}
            <section className="space-y-6">
              <div>
                <span className="text-rose-500 text-xs font-black uppercase tracking-widest block mb-1">Most Popular Subjects This Month</span>
                <h3 className="font-serif font-black text-2xl sm:text-3xl text-slate-800 uppercase italic tracking-tight">
                  Explore Learning Tracks
                </h3>
              </div>

              <SubjectOrbit 
                onSelectSubject={(subjName) => {
                  setSelectedSubjectFilter(subjName);
                  setActiveTab("tutors");
                }}
              />
            </section>

            {/* Global interactive Hotspot Network Map */}
            <section className="bg-slate-900 rounded-[2.5rem] p-8 sm:p-10 border-b-[12px] border-slate-950 text-white relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 space-y-4">
                  <span className="text-amber-400 text-xs font-black uppercase tracking-widest block">Connecting 50,000+ Verified Private Educators</span>
                  <h3 className="font-serif font-black text-3xl uppercase italic tracking-tight text-white leading-none">
                    SmartHead Worldwide Network
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
                    Click the pulsate hotspots on our global deployment projection map to view statistics of active certified educational leaders near those cities!
                  </p>

                  {/* Showcase details dynamically */}
                  <div className="bg-white/10 p-5 rounded-2xl border border-white/15 h-28 flex flex-col justify-center">
                    {activeHotspotAlert ? (
                      <div className="animate-fade-in">
                        <p className="text-[10px] font-black uppercase tracking-widest text-amber-300">Hub: {activeHotspotAlert.label}</p>
                        <p className="text-xl font-serif font-black italic text-white mt-1">{activeHotspotAlert.count}</p>
                      </div>
                    ) : (
                      <p className="text-xs font-bold text-slate-300 tracking-wide text-center uppercase">
                        Hover or click a red map marker indicator to trigger stats...
                      </p>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-8 flex items-center justify-center relative bg-indigo-950/20 rounded-3xl border border-white/5 p-4 min-h-[320px]">
                  {/* Styled simplified World Map graphics wrapper */}
                  <div className="relative w-full aspect-[16/10] max-w-[640px] opacity-90">
                    <img 
                      src="https://nextgentutors.co.za/wp-content/uploads/2016/12/map.png" 
                      alt="network vector" 
                      className="w-full h-full object-contain filter invert opacity-20"
                    />
                    
                    {/* Pulsate Hotspot buttons based on data coordinates */}
                    {HOTSPOTS.map((hot) => (
                      <button
                        key={hot.id}
                        onMouseEnter={() => setActiveHotspotAlert({ label: hot.label, count: hot.count })}
                        onClick={() => setActiveHotspotAlert({ label: hot.label, count: hot.count })}
                        style={{ top: hot.top, left: hot.left }}
                        className="absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                      >
                        <span className="absolute inset-0 rounded-full bg-rose-500 animate-ping-slow opacity-80" />
                        <span className="relative block w-3 h-3 mx-auto bg-amber-400 rounded-full border border-slate-900 group-hover:scale-125 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* World's cities statistics counters bar (Vetted network statistics block from live site data) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-8 flex items-center gap-4 shadow-sm hover:translate-y-[-2px] transition-transform">
                <span className="text-4xl bg-rose-100 p-3 rounded-2xl block shrink-0 select-none">🌍</span>
                <div>
                  <h4 className="font-serif font-black text-2xl text-slate-800 leading-tight">50,000+</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide leading-none mt-1">Great Vetted Tutors</p>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-8 flex items-center gap-4 shadow-sm hover:translate-y-[-2px] transition-transform">
                <span className="text-4xl bg-amber-100 p-3 rounded-2xl block shrink-0 select-none">🎓</span>
                <div>
                  <h4 className="font-serif font-black text-2xl text-slate-800 leading-tight">52,100+</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide leading-none mt-1">Clever Learners Linked</p>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-8 flex items-center gap-4 shadow-sm hover:translate-y-[-2px] transition-transform">
                <span className="text-4xl bg-emerald-100 p-3 rounded-2xl block shrink-0 select-none">📍</span>
                <div>
                  <h4 className="font-serif font-black text-2xl text-slate-800 leading-tight">3,900+</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide leading-none mt-1">Cape, JHB & PTA Suburbs</p>
                </div>
              </div>
            </div>

            {/* Playful Testimonials Bento Row */}
            <section className="space-y-6">
              <div>
                <span className="text-rose-500 text-xs font-black uppercase tracking-widest block mb-1">Happy Clients Said About Our Service</span>
                <h3 className="font-serif font-black text-2xl sm:text-3xl text-slate-800 uppercase italic tracking-tight">
                  Our Testimonials
                </h3>
              </div>

              <TestimonialSlider />
            </section>

            {/* Custom CTA Action Banner matching live site styles (Do You Need Help) */}
            <section className="bg-[#092746] rounded-[2.5rem] p-8 sm:p-10 border-2 border-[#134477] border-b-8 shadow-xl text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Overlay abstract background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(174,206,97,0.15),transparent_60%)] pointer-events-none" />
              <div className="absolute top-0 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-2 relative z-10 text-center md:text-left">
                <span className="text-[#aece61] text-xs font-black uppercase tracking-widest block">Call Us &bull; 800-123-4567</span>
                <h3 className="font-serif font-black text-2xl sm:text-3xl uppercase italic tracking-tight leading-none text-white">
                  Do You Need Help?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-bold max-w-xl">
                  Our South African educational placement specialists are standing by to help you find the absolute perfect tutor for you or your kid absolutely free of charge.
                </p>
              </div>

              <div className="shrink-0 relative z-10 w-full md:w-auto">
                <button
                  onClick={() => {
                    setSelectedSubjectFilter("");
                    setSelectedZipcodeFilter("");
                    setSelectedGroupTypeFilter("all");
                    setActiveTab("tutors");
                    // Speak to Match AI helper
                    setChatMessages(prev => [
                      ...prev,
                      { role: "user", text: "I need help finding an expert tutor!" },
                      { role: "advisor", text: "No problem! I am our automated matching coordinator. What grade level or specific subject area is the tutoring for? Tell me or let me know a suburb zipcode!" }
                    ]);
                  }}
                  className="w-full bg-[#aece61] hover:bg-[#b8d86a] text-slate-900 font-black px-8 py-4 rounded-2xl shadow-lg active:scale-95 transition-all text-xs uppercase tracking-wider block text-center border-b-4 border-[#8ba44d]"
                >
                  Make an Appointment
                </button>
              </div>
            </section>

            {/* Latest News / Guide Section (Smarthead WP aligned) */}
            <section className="space-y-6">
              <div>
                <span className="text-rose-500 text-xs font-black uppercase tracking-widest block mb-1">More Than 50,000 Tutors In Our Network</span>
                <h3 className="font-serif font-black text-2xl sm:text-3xl text-slate-800 uppercase italic tracking-tight">
                  Latest Educational News & Guides
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* News card 1 */}
                <div 
                  onClick={() => setActiveArticle({
                    title: "Back-to-School: Tutoring as a Proactive Tool",
                    date: "July 28, 2026",
                    author: "NextGen Editorial Team",
                    content: "Tutoring is often viewed as a fallback option when a student is already struggling. However, the most successful learners use tutoring proactively. By establishing a study routine with a professional qualified mentor, students can digest upcoming curricula before they are taught in class, turning anxious last-minute cramming into confident active participation. Our statistics show that proactive tutoring increases final matric qualification marks by an average of 18% in CAPS & IEB mathematics and physical science!"
                  })}
                  className="group bg-white rounded-[2rem] overflow-hidden border-2 border-slate-200 border-b-8 shadow-md hover:shadow-xl hover:border-[#aece61] transition-all cursor-pointer flex flex-col sm:flex-row"
                >
                  <div className="sm:w-44 h-48 sm:h-auto overflow-hidden bg-slate-900 shrink-0 relative">
                    <img 
                      src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=300"
                      alt="Proactive Tutoring guide poster illustration"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-[10px] text-white font-bold uppercase sm:hidden">
                      Matric Prep &bull; July 2026
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[#aece61] text-[10px] font-black uppercase tracking-widest block leading-none">Matric Prep &bull; July 28, 2026</span>
                      <h4 className="font-serif font-black text-lg text-slate-800 uppercase tracking-tight italic group-hover:text-rose-500 transition-colors leading-tight">
                        Back-to-School: Tutoring as a Proactive Tool
                      </h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-3">
                        Most families see extra classes as remedial. Discover how top distinction students leverage tutors as proactive curriculum leaders...
                      </p>
                    </div>
                    <span className="text-[10px] font-black uppercase text-rose-500 tracking-wider flex items-center gap-1.5 mt-4">
                      Read Full Article <ChevronRight className="h-3 w-3 stroke-[3]" />
                    </span>
                  </div>
                </div>

                {/* News card 2 */}
                <div 
                  onClick={() => setActiveArticle({
                    title: "10 Tips How to Find Your Ideal Tutor",
                    date: "June 25, 2026",
                    author: "SmartHead Advisory Team",
                    content: "Finding the perfect educator isn't just about matching schedules; it's about matching personalities, teaching styles, and learning tracks. (1) Look for background-vetted credentials. (2) Confirm expertise in the specific syllabus (CAPS vs. IEB). (3) Read student reviews. (4) Seek lesson trial options with a refund guarantee. Our direct directory features top-performing university grads and certified teachers near you, matched with our SmartHead matchmaking assistant to handle matching in seconds!"
                  })}
                  className="group bg-white rounded-[2rem] overflow-hidden border-2 border-slate-200 border-b-8 shadow-md hover:shadow-xl hover:border-rose-400 transition-all cursor-pointer flex flex-col sm:flex-row"
                >
                  <div className="sm:w-44 h-48 sm:h-auto overflow-hidden bg-slate-900 shrink-0 relative">
                    <img 
                      src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=300"
                      alt="10 Tips tutor selection guide illustration"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-[10px] text-white font-bold uppercase sm:hidden">
                      Pro Tips &bull; June 2026
                    </div>
                  </div>
                  <div className="p-6 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-rose-500 text-[10px] font-black uppercase tracking-widest block leading-none">Pro Tips &bull; June 25, 2026</span>
                      <h4 className="font-serif font-black text-lg text-slate-800 uppercase tracking-tight italic group-hover:text-rose-500 transition-colors leading-tight">
                        10 Tips How to Find Your Ideal Tutor
                      </h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed line-clamp-3">
                        Choosing a private educator doesn't have to be a gamble. Read our vetted 10-step checklist before making bookings...
                      </p>
                    </div>
                    <span className="text-[10px] font-black uppercase text-rose-500 tracking-wider flex items-center gap-1.5 mt-4">
                      Read Full Article <ChevronRight className="h-3 w-3 stroke-[3]" />
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick alert tips matching Indigo-600 brutal style */}
            <div className="bg-indigo-600 rounded-3xl p-6 text-white flex flex-col sm:flex-row items-center gap-6 shadow-xl border-b-8 border-indigo-900 relative overflow-hidden">
              <div className="bg-amber-400 text-slate-900 font-black w-14 h-14 rounded-full flex items-center justify-center text-3xl shadow-md shrink-0">
                💡
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-black uppercase text-lg tracking-tight italic">Quick Study recommendation</h4>
                <p className="text-xs sm:text-sm font-bold text-indigo-100">
                  Preparing for AP chemistry or high school algebra? Let our Matchmaker AI adviser in the "Tutors Match" section suggest the absolute best tutor for your syllabus in 5 seconds flat!
                </p>
              </div>
              <div className="sm:ml-auto shrink-0 w-full sm:w-auto">
                <button 
                  onClick={() => setActiveTab("tutors")}
                  className="w-full bg-white hover:bg-amber-50 text-indigo-600 font-black px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors active:scale-95"
                >
                  Ask Match AI Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================= tab 2: PRICING ================= */}
        {activeTab === "pricing" && (
          <PricingSection />
        )}

        {/* ================= tab 3: BECOME A TUTOR ================= */}
        {activeTab === "become-tutor" && (
          <BecomeTutorSection />
        )}

        {/* ================= tab 4: SAFETY GUIDE ================= */}
        {activeTab === "safety" && (
          <SafetySection />
        )}

        {/* ================= tab 5: ABOUT US ================= */}
        {activeTab === "about" && (
          <AboutUsSection />
        )}

        {/* ================= tab 6: PRIVACY & TERMS ================= */}
        {activeTab === "legal" && (
          <LegalSection />
        )}

        {/* ================= tab 2: TUTORS directory & Chat MATCHMAKER ================= */}
        {activeTab === "tutors" && (

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in pb-12">
            
            {/* Left Content column: Active listings based on filter */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border-2 border-slate-200">
                <div>
                  <h3 className="font-serif font-black text-xl text-slate-800 italic uppercase leading-none">
                    NextGen Direct Directory
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 uppercase font-bold">
                    Found {matchedTutors.length} certified private tutors matching requirements
                  </p>
                </div>

                {/* Reset Filters action */}
                {(selectedSubjectFilter || selectedZipcodeFilter || selectedGroupTypeFilter !== "all") && (
                  <button
                    onClick={() => {
                      setSelectedSubjectFilter("");
                      setSelectedZipcodeFilter("");
                      setSelectedGroupTypeFilter("all");
                    }}
                    className="text-xs font-black text-rose-500 hover:underline uppercase tracking-wider"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>

              {/* Tutors Cards dynamic rendering grid */}
              {matchedTutors.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {matchedTutors.map((tutor) => (
                    <div key={tutor.id}>
                      <TutorCard
                        tutor={tutor}
                        onSelectTutor={(t) => setSelectedTutorForDetail(t)}
                        onBookClick={(t) => {
                          setSelectedTutorForBooking(t);
                          // pre-select first slot
                          const slots = Object.values(t.availability)[0] || [];
                          setBookingSlot(slots[0] || "");
                        }}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-[2rem] border-2 border-slate-250 border-b-6 text-center space-y-4">
                  <span className="text-5xl block">🔍</span>
                  <h4 className="font-serif font-black text-xl text-slate-700 uppercase italic">No exact tutor matches...</h4>
                  <p className="text-sm text-slate-500 max-w-md mx-auto">
                    Try clearing the zipcode or subject specification. Alternatively, type a request to our AI Companion on the right to browse custom support!
                  </p>
                  <button
                    onClick={() => {
                      setSelectedSubjectFilter("");
                      setSelectedZipcodeFilter("");
                      setSelectedGroupTypeFilter("all");
                    }}
                    className="bg-rose-500 text-white font-black text-xs uppercase tracking-wider px-6 py-3 rounded-xl shadow-md border-b-4 border-rose-700"
                  >
                    Reset Directory Filter
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Dynamic Gemini advisor bento-card */}
            <div className="lg:col-span-4 lg:sticky lg:top-36 h-[620px] flex flex-col">
              <div className="bg-indigo-950 text-white rounded-[2rem] border-b-[10px] border-indigo-980 shadow-2xl flex-1 flex flex-col min-h-0 overflow-hidden relative border border-white/10">
                {/* Header title block */}
                <div className="p-5 bg-indigo-900 border-b border-white/10 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center text-slate-900 font-bold text-lg border-b-2 border-amber-600">
                      🧠
                    </div>
                    <div>
                      <h4 className="font-serif font-black text-sm uppercase italic text-amber-300 leading-none">NextGen Match AI</h4>
                      <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest leading-none mt-1">Syllabus Adviser</p>
                    </div>
                  </div>
                  <span className="bg-rose-500 text-[9px] text-white font-black uppercase tracking-widest px-2.5 py-1 rounded-lg">Online</span>
                </div>

                {/* messages dialog container */}
                <div className="flex-1 p-5 overflow-y-auto space-y-4 min-h-0">
                  {chatMessages.map((msg, index) => (
                    <div 
                      key={index} 
                      className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} animate-fade-in`}
                    >
                      <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 mb-1">
                        {msg.role === "user" ? "Student" : "Adviser Agent"}
                      </span>
                      <div 
                        className={`p-3.5 rounded-2xl text-xs font-medium tracking-wide leading-relaxed max-w-[85%] border shadow-sm ${
                          msg.role === "user" 
                            ? "bg-amber-400 text-slate-900 border-amber-300 rounded-tr-none" 
                            : "bg-slate-800 text-white border-slate-705 rounded-tl-none"
                        }`}
                        dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
                      />
                    </div>
                  ))}
                  {isChatLoading && (
                    <div className="flex flex-col items-start animate-pulse">
                      <span className="text-[9px] font-black text-slate-400">Adviser is matching...</span>
                      <div className="bg-slate-800 text-slate-300 p-3.5 rounded-2xl text-xs rounded-tl-none mt-1 border border-slate-700">
                        Analyzing curriculum criteria & active tutor profiles...
                      </div>
                    </div>
                  )}
                  <div ref={chatBottomRef} />
                </div>

                {/* Preset Chips Quick Actions */}
                <div className="p-3 bg-indigo-980 border-t border-white/5 shrink-0 flex flex-wrap gap-1.5 justify-center">
                  <span className="text-[9px] font-black text-slate-400 uppercase w-full text-center block mb-1">Quick match triggers:</span>
                  <button 
                    onClick={() => triggerQuickTopic("Suggest a great React coding tutor")}
                    className="bg-white/5 hover:bg-white/10 text-[10px] font-bold text-slate-200 px-2.5 py-1.5 rounded-xl border border-white/10 transition-colors"
                  >
                    💻 React Coding
                  </button>
                  <button 
                    onClick={() => triggerQuickTopic("Who can tutor Advanced Math or Calculus?")}
                    className="bg-white/5 hover:bg-white/10 text-[10px] font-bold text-slate-200 px-2.5 py-1.5 rounded-xl border border-white/10 transition-colors"
                  >
                    📐 Calculus Math
                  </button>
                  <button 
                    onClick={() => triggerQuickTopic("Match me with a Spanish language translator")}
                    className="bg-white/5 hover:bg-white/10 text-[10px] font-bold text-slate-200 px-2.5 py-1.5 rounded-xl border border-white/10 transition-colors"
                  >
                    🗣 Spanish Conversational
                  </button>
                </div>

                {/* Entry input box */}
                <form onSubmit={handleSendChatMessage} className="p-4 bg-indigo-900 border-t border-white/10 shrink-0 flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Type an academic query..."
                    className="flex-1 bg-slate-950 text-white font-medium pl-4 pr-3 py-3 rounded-xl text-xs focus:ring-2 focus:ring-amber-400 outline-none border border-white/10 placeholder:text-slate-500"
                  />
                  <button
                    id="chat-submit-btn"
                    type="submit"
                    className="bg-amber-400 hover:bg-amber-500 text-slate-900 px-4 py-3 rounded-xl font-black text-xs shrink-0 active:scale-95 transition-all border-b-2 border-amber-600"
                  >
                    <Send className="h-4.5 w-4.5 stroke-[2.5]" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ================= tab 3: STUDENT DESK (DASHBOARD) ================= */}
        {activeTab === "dashboard" && (
          <div className="space-y-8 animate-fade-in pb-16">
            
            {/* Header statistics panels */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              {/* Stat 1: Learning streak */}
              <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-6 shadow-sm flex items-center gap-4 relative overflow-hidden">
                <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center text-3xl shrink-0 text-rose-500 border-b-4 border-rose-300">
                  🔥
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Lesson Streak</p>
                  <p className="text-2xl font-black text-slate-800 italic uppercase">12 Days Active</p>
                </div>
              </div>

              {/* Stat 2: Total Hours Completed */}
              <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-6 shadow-sm flex items-center gap-4 relative overflow-hidden">
                <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-3xl shrink-0 text-amber-500 border-b-4 border-amber-300">
                  ⌛
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Hours Earned</p>
                  <p className="text-2xl font-black text-slate-800 italic uppercase">38 Total Hours</p>
                </div>
              </div>

              {/* Stat 3: Next booked classroom */}
              <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-6 shadow-sm flex items-center gap-4 relative overflow-hidden">
                <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-3xl shrink-0 text-emerald-500 border-b-4 border-emerald-300">
                  📅
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Next Session</p>
                  <p className="text-[13px] font-black text-slate-800 uppercase tracking-tight block truncate max-w-[170px]">
                    {bookings.filter(b => b.status === "approved")[0]?.tutorName || "None scheduled"}
                  </p>
                </div>
              </div>

              {/* Stat 4: Student wallet balance */}
              <div className="bg-white rounded-3xl p-6 border-2 border-slate-200 border-b-6 shadow-sm flex items-center gap-4 relative overflow-hidden">
                <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-3xl shrink-0 text-indigo-500 border-b-4 border-indigo-300">
                  💳
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Refund Wallet</p>
                  <p className="text-2xl font-black text-slate-800 italic uppercase">$120 Credit</p>
                </div>
              </div>
            </div>

            {/* Simulated Live virtual classroom screen overlay if active */}
            {activeClassroomSession && (
              <div className="bg-slate-900 text-white rounded-[2rem] p-6 sm:p-8 border-b-[10px] border-slate-950 relative overflow-hidden border border-white/10 animate-fade-in space-y-6">
                
                {/* Classroom header details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse shrink-0" />
                    <div>
                      <p className="text-[11px] font-black uppercase text-rose-400 tracking-widest leading-none">Class Session Active</p>
                      <h4 className="font-serif font-black text-xl italic text-amber-300 leading-none mt-1">
                        Syllabus room with {activeClassroomSession.tutorName}
                      </h4>
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <span className="text-xs bg-white/10 px-3 py-1 rounded-xl text-slate-300 font-mono">
                      Target: {activeClassroomSession.subject} (High-School)
                    </span>
                    <button
                      onClick={() => {
                        setActiveClassroomSession(null);
                        setDrawnPoints([]);
                      }}
                      className="text-xs bg-rose-500 hover:bg-rose-600 font-extrabold text-white px-3.5 py-1 rounded-xl uppercase tracking-wider"
                    >
                      Exit Classroom
                    </button>
                  </div>
                </div>

                {/* Split workspace */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  
                  {/* Left: simulated interactive drawing whiteboard */}
                  <div className="md:col-span-7 flex flex-col space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                      <span>💻 Interactive Learning Whiteboard</span>
                      <button 
                        onClick={() => setDrawnPoints([])}
                        className="text-amber-400 hover:underline text-[10px] uppercase font-black"
                      >
                        Reset Canvas
                      </button>
                    </div>

                    <div className="bg-white rounded-2xl overflow-hidden border-4 border-slate-800 h-52 relative flex items-center justify-center">
                      <canvas
                        ref={canvasRef}
                        width={400}
                        height={200}
                        onClick={handleWhiteboardClick}
                        className="w-full h-full cursor-crosshair bg-slate-50 block"
                      />
                      <div className="absolute bottom-2.5 right-2.5 bg-slate-900/85 text-slate-100 text-[10px] font-bold px-3 py-1.5 rounded-lg select-none pointer-events-none">
                        Click on the screen grid to sketch formula pathways
                      </div>
                    </div>
                  </div>

                  {/* Right: classroom text messaging logs */}
                  <div className="md:col-span-5 flex flex-col justify-between bg-slate-950 rounded-2xl border border-white/5 p-4 h-60 min-h-0">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pb-2 border-b border-white/5">
                      Classroom Chat Channel
                    </p>
                    <div className="flex-1 overflow-y-auto py-3 space-y-2 text-xs min-h-0">
                      {classroomMessages.map((cm, idx) => (
                        <div key={idx} className="block leading-relaxed">
                          <strong className={cm.sender === "You" ? "text-amber-400" : "text-rose-400"}>{cm.sender}:</strong>
                          <span className="text-slate-200 ml-1.5 font-sans font-medium">{cm.text}</span>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSendClassMessage} className="flex gap-2 border-t border-white/5 pt-2">
                      <input
                        type="text"
                        value={classInputMsg}
                        onChange={(e) => setClassInputMsg(e.target.value)}
                        placeholder="Send message to tutor..."
                        className="flex-1 bg-slate-900 text-white border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-amber-400 placeholder:text-slate-600"
                      />
                      <button
                        type="submit"
                        className="bg-amber-400 hover:bg-amber-500 text-slate-900 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider"
                      >
                        Send
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* List of active bookings */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border-2 border-slate-200 border-b-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-serif font-black text-2xl text-slate-800 uppercase italic leading-none">
                    Scheduled Lessons
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 uppercase font-bold">
                    Persisted training milestones and scheduled sessions
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("tutors")}
                  className="bg-rose-500 hover:bg-rose-600 text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-xl border-b-4 border-rose-800 transition-all active:scale-95 text-center"
                >
                  Schedule Another Lesson
                </button>
              </div>

              {bookings.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse font-sans text-xs">
                    <thead>
                      <tr className="border-b-2 border-slate-200 text-slate-400 font-extrabold uppercase tracking-widest bg-slate-50">
                        <th className="py-4 px-4">Subject</th>
                        <th className="py-4 px-4">Tutor</th>
                        <th className="py-4 px-4">Date scheduled</th>
                        <th className="py-4 px-4">Time block</th>
                        <th className="py-4 px-4">Class format</th>
                        <th className="py-4 px-4">Status</th>
                        <th className="py-4 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {bookings.map((book) => (
                        <tr key={book.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-4 px-4">
                            <span className="font-extrabold text-slate-900 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg">
                              {book.subject}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-black">{book.tutorName}</td>
                          <td className="py-4 px-4 font-mono">{book.date}</td>
                          <td className="py-4 px-4 font-mono text-slate-500">{book.timeSlot}</td>
                          <td className="py-4 px-4 uppercase text-[10px] font-black">
                            {book.groupType === "online" ? (
                              <span className="text-indigo-600 flex items-center gap-1">
                                <Monitor className="h-3.5 w-3.5" /> Virtual Room
                              </span>
                            ) : (
                              <span className="text-emerald-700 flex items-center gap-1">
                                <Users className="h-3.5 w-3.5" /> In-person hub
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-4">
                            {book.status === "approved" && (
                              <span className="bg-emerald-100 text-emerald-800 px-3/1 text-[10px] font-extrabold uppercase tracking-wider rounded-full px-2.5 py-0.5 inline-block">
                                Approved Block
                              </span>
                            )}
                            {book.status === "pending" && (
                              <span className="bg-amber-100 text-amber-800 px-3/1 text-[10px] font-extrabold uppercase tracking-wider rounded-full px-2.5 py-0.5 inline-block">
                                Pending Review
                              </span>
                            )}
                            {book.status === "cancelled" && (
                              <span className="bg-rose-100 text-rose-800 px-3/1 text-[10px] font-extrabold uppercase tracking-wider rounded-full px-2.5 py-0.5 inline-block">
                                Cancelled
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-4 text-right space-x-2">
                            {book.status !== "cancelled" && (
                              <>
                                {book.groupType === "online" && (
                                  <button
                                    onClick={() => {
                                      setActiveClassroomSession(book);
                                      setDrawnPoints([]);
                                      // Scroll down
                                      setTimeout(() => {
                                        window.scrollTo({ top: 120, behavior: "smooth" });
                                      }, 100);
                                    }}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold uppercase text-[10px] px-3.5 py-1.5 rounded-lg tracking-wider"
                                  >
                                    Join Room
                                  </button>
                                )}
                                <button
                                  onClick={() => handleCancelBooking(book.id)}
                                  className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 p-2 rounded-xl transition-colors"
                                  title="Cancel lesson slot"
                                >
                                  <Trash2 className="h-4.5 w-4.5" />
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-8 text-center bg-slate-50 rounded-2xl">
                  <p className="text-sm font-bold text-slate-400">No trial sessions scheduled yet. Click 'Tutors Match' above to book an interactive session.</p>
                </div>
              )}
            </div>

            {/* Self-Study schedule analytics tracker chart panel */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border-2 border-slate-200 border-b-8 shadow-sm">
              <div className="mb-6">
                <h3 className="font-serif font-black text-2xl text-slate-800 uppercase italic leading-none">
                  Your Learning Progress Statistics
                </h3>
                <p className="text-xs text-slate-400 mt-1 uppercase font-bold">
                  Track dynamic syllabi goals and completed modules this month
                </p>
              </div>

              {/* Styled interactive stat charts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Left: Study Subjects split */}
                <div className="bg-rose-50/50 rounded-2xl p-5 border border-rose-100 space-y-4">
                  <p className="text-xs font-black text-slate-800 uppercase tracking-widest">Syllabus completed percentage</p>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                        <span>🧪 CHEMISTRY</span>
                        <span>80% Done</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-rose-500 h-full rounded-full" style={{ width: "80%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                        <span>💻 WEB DEVELOPMENT & CODING</span>
                        <span>55% Done</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: "55%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                        <span>🗣 SPANISH COMMUNICATIVE</span>
                        <span>40% Done</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: "40%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Milestone checklists */}
                <div className="bg-amber-50/50 rounded-2xl p-5 border border-amber-100 space-y-3">
                  <p className="text-xs font-black text-slate-800 uppercase tracking-widest">Active Study Checklists</p>
                  <div className="space-y-2 text-xs font-bold text-slate-700">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-500 text-sm">✔</span>
                      <span className="line-through text-slate-400">Complete React component composition basics</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-500 text-sm">✔</span>
                      <span className="line-through text-slate-400">Finish lesson with Sharon Brown</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-amber-500 text-sm">⏳</span>
                      <span>Review organic chemistry lab reaction mechanics</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-amber-500 text-sm">⏳</span>
                      <span>Formulate essay summary parameters for Marketing track</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ================= MODAL: BESPOKE NEWS ARTICLE READER ================= */}
      {activeArticle && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-55 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-[2.5rem] max-w-xl w-full p-6 sm:p-8 border-2 border-slate-200 border-b-[10px] max-h-[90vh] overflow-y-auto space-y-6 relative relative">
            <button 
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 p-2 rounded-full border border-slate-200 hover:border-rose-450 hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors"
              aria-label="Close modal article"
            >
              <X className="h-5 w-5 stroke-[2.5]" />
            </button>

            <div className="space-y-4 pt-4 sm:pt-0">
              <span className="bg-rose-100 text-rose-600 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                {activeArticle.date} &bull; Editorial Vetted
              </span>
              <h3 className="font-serif font-black text-2xl sm:text-3xl text-slate-800 uppercase italic tracking-tight leading-tight">
                {activeArticle.title}
              </h3>
              <p className="text-[10px] font-bold text-slate-450 uppercase tracking-widest leading-none">
                Published BY: {activeArticle.author} &bull; SmartHead Blog
              </p>
            </div>

            <div className="h-44 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 relative">
              <img 
                src={activeArticle.title.includes("School") 
                  ? "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800" 
                  : "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800"
                }
                alt="article cover visual" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed tracking-wide italic whitespace-pre-line bg-slate-50 p-6 rounded-2xl border border-slate-100">
                "{activeArticle.content}"
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                &copy; NextGen Tutors Group SA
              </p>
              <button 
                onClick={() => setActiveArticle(null)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-black px-6 py-2.5 rounded-xl uppercase tracking-wider text-xs border-b-2 border-slate-950 transition-colors"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 1: TUTOR DETAILED BIO DIRECTORY ================= */}
      {selectedTutorForDetail && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-[2.5rem] max-w-2xl w-full p-6 sm:p-8 border-2 border-slate-200 border-b-8 max-h-[90vh] overflow-y-auto space-y-6">
            
            {/* Header row */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-150 border-2 border-slate-100 shrink-0">
                  <img src={selectedTutorForDetail.imageUrl} alt={selectedTutorForDetail.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-black text-2xl text-slate-850 italic uppercase tracking-tight leading-none">
                      {selectedTutorForDetail.name}
                    </h3>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-lg flex items-center gap-0.5">
                      ★ {selectedTutorForDetail.rating.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mt-1">Syllabus Coordinator</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedTutorForDetail(null)}
                className="p-1.5 rounded-xl hover:bg-slate-150 text-slate-400 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Core facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Degree / Certification</span>
                <span className="text-xs font-bold text-slate-800 block">{selectedTutorForDetail.degree}</span>
              </div>
              <div className="bg-rose-50/50 p-4 rounded-2xl space-y-1 border border-rose-100/50">
                <span className="text-[10px] font-black uppercase tracking-widest text-rose-400 block">Platform Verified Rating</span>
                <span className="text-xs font-black text-rose-600 block">{selectedTutorForDetail.reviewsCount} Successful Lessons</span>
              </div>
            </div>

            {/* In-depth bio text */}
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Personal Statement:</span>
              <p className="text-xs sm:text-sm text-slate-600 font-sans tracking-wide leading-relaxed">
                "{selectedTutorForDetail.bio}"
              </p>
            </div>

            {/* Subjects list */}
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Certified to coach these syllabi:</span>
              <div className="flex flex-wrap gap-2">
                {selectedTutorForDetail.subjects.map((sub, idx) => (
                  <span key={idx} className="bg-rose-50 border border-rose-150 text-rose-600 text-xs font-bold px-3 py-1.5 rounded-xl">
                    {sub}
                  </span>
                ))}
              </div>
            </div>

            {/* Availability details */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Normal availability time blocks:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {Object.entries(selectedTutorForDetail.availability).map(([day, times]) => (
                  <div key={day} className="bg-slate-50 p-3 rounded-xl flex justify-between items-center font-semibold">
                    <span className="text-slate-800 font-black uppercase text-[10px]">{day}</span>
                    <span className="text-slate-500 font-mono text-[11.5px]">{(times as string[]).join(" or ")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Booking action trigger inside detail */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Hourly Rate Fee</p>
                <p className="font-serif font-black text-2xl text-slate-800 italic uppercase">
                  ${selectedTutorForDetail.hourlyRate} <span className="text-xs font-sans font-bold text-slate-400">/ Hour</span>
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedTutorForBooking(selectedTutorForDetail);
                  setSelectedTutorForDetail(null);
                  const slots = Object.values(selectedTutorForDetail.availability)[0] || [];
                  setBookingSlot(slots[0] || "");
                }}
                className="bg-rose-500 hover:bg-rose-600 text-white font-black text-xs uppercase tracking-wider px-8 py-4 rounded-xl border-b-4 border-rose-800 active:scale-95 transition-all text-center shrink-0"
              >
                Book scheduled block
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: INTERACTIVE SCHEDULER & BOOKING OVERLAY ================= */}
      {selectedTutorForBooking && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-[2.5rem] max-w-md w-full p-6 sm:p-8 border-2 border-slate-200 border-b-8 shadow-2xl relative overflow-hidden">
            
            {/* Banner element */}
            <div className="absolute top-0 inset-x-0 h-4 bg-amber-400" />
            
            {bookingSuccessMode ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto border-b-4 border-emerald-300">
                  ✔
                </div>
                <h4 className="font-serif font-black text-xl italic text-slate-850 uppercase">Session Booked!</h4>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Your lesson slot with **{selectedTutorForBooking.name}** has been matched and synced inside your dashboard!
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Header title */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif font-black text-xl italic text-slate-850 uppercase leading-none">
                      Schedule Class Block
                    </h3>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-1">
                      Tutor: {selectedTutorForBooking.name} (${selectedTutorForBooking.hourlyRate}/Hr)
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedTutorForBooking(null)}
                    className="p-1 rounded-xl text-slate-400 hover:bg-slate-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleConfirmNewBooking} className="space-y-4 text-xs font-semibold">
                  
                  {/* Subject automatic display */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Class Subject topic</label>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-150 font-bold block text-slate-800 text-xs">
                      {selectedTutorForBooking.subjects[0] || "General Study Support"}
                    </div>
                  </div>

                  {/* Format toggle: online vs in person */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 block">Class Format format</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setBookingGroupType("online")}
                        className={`py-2.5 rounded-xl border-2 font-bold text-center transition-all ${
                          bookingGroupType === "online" 
                            ? "bg-rose-50 border-rose-400 text-rose-600" 
                            : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                        }`}
                      >
                        Monitor Online Room
                      </button>
                      <button
                        type="button"
                        onClick={() => setBookingGroupType("personal")}
                        className={`py-2.5 rounded-xl border-2 font-bold text-center transition-all ${
                          bookingGroupType === "personal" 
                            ? "bg-rose-50 border-rose-400 text-rose-600" 
                            : "bg-white border-slate-200 text-slate-500 hover:border-slate-350"
                        }`}
                      >
                        Users In-Person Hub
                      </button>
                    </div>
                  </div>

                  {/* Date selection picker */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 block">Date choice</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-slate-200 p-3 rounded-xl outline-none font-bold text-slate-800"
                    />
                  </div>

                  {/* Time slot picker option bubbles */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase text-slate-400 block">Available hour options</label>
                    <div className="flex flex-wrap gap-2">
                      {Object.values(selectedTutorForBooking.availability).flatMap(x => x).slice(0, 4).map((slot, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setBookingSlot(slot)}
                          className={`px-3 py-2 rounded-xl text-[11px] font-bold tracking-tight transition-all border ${
                            bookingSlot === slot
                              ? "bg-amber-400 text-slate-900 border-amber-500 scale-[1.03] shadow-xs"
                              : "bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-150"
                          }`}
                        >
                          🕒 {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Student Credentials fields */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-400">Student Name</label>
                        <input
                          type="text"
                          required
                          value={bookingStudentName}
                          onChange={(e) => setBookingStudentName(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-black uppercase text-slate-400">Student Email</label>
                        <input
                          type="email"
                          required
                          value={bookingStudentEmail}
                          onChange={(e) => setBookingStudentEmail(e.target.value)}
                          className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Confirm submit trigger */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full bg-amber-400 hover:bg-amber-500 text-slate-900 font-black py-3 rounded-xl border-b-4 border-amber-600 hover:border-amber-700 uppercase tracking-widest text-xs shadow-md transition-all active:scale-95"
                    >
                      Process Class Booking
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= MODAL 3: BECOME A TUTOR REGISTRATION FORM ================= */}
      {showTutorRegisterModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-[2.5rem] max-w-lg w-full p-6 sm:p-8 border-2 border-slate-200 border-b-8 shadow-2xl relative">
            <div className="absolute top-0 inset-x-0 h-4 bg-rose-500" />
            
            <button
              onClick={() => {
                setShowTutorRegisterModal(false);
                setFormSuccessMsg("");
              }}
              className="absolute top-6 right-6 p-1 rounded-xl text-slate-400 hover:bg-slate-100"
            >
              <X className="h-6 w-6" />
            </button>

            {formSuccessMsg ? (
              <div className="text-center py-8 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center text-3xl mx-auto border-b-4 border-rose-300">
                  🎉
                </div>
                <h4 className="font-serif font-black text-xl italic text-slate-850 uppercase">Form registered successfully!</h4>
                <p className="text-xs text-slate-600 max-w-xs mx-auto">
                  {formSuccessMsg}
                </p>
              </div>
            ) : (
              <form onSubmit={handleBecomeTutorSubmit} className="space-y-4 text-xs font-semibold">
                <div>
                  <h3 className="font-serif font-black text-xl italic text-slate-850 uppercase leading-none">
                    Become a NextGen Tutor
                  </h3>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-1">
                    Collaborate with professional, talented tutors from all over South Africa!
                  </p>
                </div>

                {/* Name */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Jane Foster"
                      value={formDataName}
                      onChange={(e) => setFormDataName(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none text-slate-800"
                    />
                  </div>
                  {/* Hourly Rate */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Hourly rate pricing fee (ZAR R)</label>
                    <input
                      type="number"
                      required
                      min={20}
                      max={85}
                      value={formDataHourly}
                      onChange={(e) => setFormDataHourly(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none text-slate-800"
                    />
                  </div>
                </div>

                {/* Degree */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Degree & credentials description</label>
                  <input
                    type="text"
                    required
                    placeholder="M.S. in Theoretical Mathematics, Harvard"
                    value={formDataDegree}
                    onChange={(e) => setFormDataDegree(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none text-slate-800"
                  />
                </div>

                {/* Expertise */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Main Focus / Expertise Area</label>
                  <input
                    type="text"
                    placeholder="Organic Chem, Calculus preparation, Node.js Web Architecture"
                    value={formDataExp}
                    onChange={(e) => setFormDataExp(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none text-slate-800"
                  />
                </div>

                {/* Subject Selection Multiselect */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase text-slate-400 block">Select Target Learning Fields (Multi-select)</label>
                  <div className="flex flex-wrap gap-1.5">
                    {["Mathematics", "English", "Chemistry", "Physics", "Coding", "Spanish", "Accounting", "Business Studies", "Marketing"].map((sub) => {
                      const selected = formDataSubjects.includes(sub);
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => toggleFormSubjectChip(sub)}
                          className={`px-3 py-1.5 rounded-xl font-bold transition-all text-[11px] uppercase ${
                            selected 
                              ? "bg-rose-500 text-white shadow-sm" 
                              : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                          }`}
                        >
                          {sub}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Avatar frame input */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Profile Photo URL (Optional)</label>
                  <input
                    type="text"
                    placeholder="https://..."
                    value={formDataAvatarUrl}
                    onChange={(e) => setFormDataAvatarUrl(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none"
                  />
                </div>

                {/* Format format switcher */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 block">Lesson delivery method</label>
                    <select
                      value={formDataFormat}
                      onChange={(e) => setFormDataFormat(e.target.value as any)}
                      className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none cursor-pointer"
                    >
                      <option value="both">Both Format</option>
                      <option value="online">Online only</option>
                      <option value="personal">In-Person only</option>
                    </select>
                  </div>
                  {/* Zip */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Zipcode Area</label>
                    <input
                      type="text"
                      maxLength={5}
                      placeholder="e.g. 10001"
                      value={formDataZip}
                      onChange={(e) => setFormDataZip(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none"
                    />
                  </div>
                </div>

                {/* Short Bio Statement */}
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Student Bio Introduction Statement</label>
                  <textarea
                    rows={2}
                    placeholder="Briefly state your mentoring experience and class schedule guidelines..."
                    value={formDataBio}
                    onChange={(e) => setFormDataBio(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none"
                  />
                </div>

                {/* Actions submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white font-black py-3 rounded-xl border-b-4 border-rose-700 hover:border-rose-800 uppercase tracking-widest text-xs shadow-md transition-all active:scale-95"
                  >
                    Submit Tutor Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= MODAL 4: AUTHENTICATION DIALOG (PRESET LOGINS) ================= */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in">
          <div className="bg-white rounded-[2.5rem] max-w-xs w-full p-6 sm:p-8 border-2 border-slate-200 border-b-8 shadow-2xl relative">
            <div className="absolute top-0 inset-x-0 h-4 bg-amber-400" />
            
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-5 right-5 p-1 rounded-xl text-slate-400 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="space-y-4 font-sans text-xs">
              <div className="text-center">
                <span className="text-rose-500 text-[10px] font-black uppercase tracking-wider block">Access Platform Accounts</span>
                <h4 className="font-serif font-black text-xl italic uppercase text-slate-850 mt-1">
                  NextGen Tutors Portal
                </h4>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Email Address</label>
                  <input
                    type="email"
                    value={loginInputEmail}
                    onChange={(e) => setLoginInputEmail(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Password</label>
                  <input
                    type="password"
                    value={loginInputPassword}
                    onChange={(e) => setLoginInputPassword(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-200 p-2.5 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div className="pt-2 text-center space-y-3">
                <button
                  type="button"
                  onClick={triggerAutoLoginStr}
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-black py-3 rounded-xl border-b-4 border-rose-700 hover:border-rose-800 uppercase tracking-widest text-xs transition-all active:scale-95 block shadow-sm"
                >
                  Verify Credentials
                </button>
                
                <button
                  type="button"
                  onClick={triggerAutoLoginStr}
                  className="w-full text-slate-500 hover:text-slate-800 font-extrabold uppercase text-[10px] bg-slate-50 py-2 rounded-xl transition-all"
                >
                  ⚡ One-Click Student Login
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
