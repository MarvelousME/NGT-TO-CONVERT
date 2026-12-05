import React, { useState } from "react";
import { Search, MapPin, Monitor, Users, Filter, BookOpen } from "lucide-react";

interface SearchFormProps {
  onSearch: (args: { subject: string; zipcode: string; groupType: string }) => void;
  subjectsList: string[];
}

export default function SearchForm({ onSearch, subjectsList }: SearchFormProps) {
  const [subject, setSubject] = useState("");
  const [zipcode, setZipcode] = useState("");
  const [groupType, setGroupType] = useState("all");
  const [showSubjectSuggestions, setShowSubjectSuggestions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ subject, zipcode, groupType });
  };

  const filteredSuggestions = subjectsList.filter((s) =>
    s.toLowerCase().includes(subject.toLowerCase())
  );

  return (
    <div className="relative z-20 max-w-5xl mx-auto px-4 -mt-16">
      <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-2xl border-2 border-amber-100 border-b-8 shadow-amber-900/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="text-rose-500 text-xs font-black uppercase tracking-widest block mb-1">
              Select Your Target Discipline
            </span>
            <h2 className="font-serif font-black text-2xl sm:text-3xl uppercase tracking-tight text-slate-800 italic leading-none">
              Match Specialised Tutors
            </h2>
          </div>
          <div className="flex gap-2 shrink-0">
            <span className="text-xs bg-rose-50 border border-rose-100 text-rose-500 font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
              <Monitor className="h-3.5 w-3.5" /> Online Classrooms
            </span>
            <span className="text-xs bg-amber-50 border border-amber-100 text-amber-600 font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" /> In-person Lessons
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Subject Entry Field */}
          <div className="relative md:col-span-4">
            <label className="block text-xs font-black text-slate-600 uppercase tracking-widest mb-2 italic">
              1. What Subject?
            </label>
            <div className="relative font-sans">
              <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-rose-500" />
              <input
                type="text"
                placeholder="Algebra, Chemistry, Coding..."
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setShowSubjectSuggestions(true);
                }}
                onFocus={() => setShowSubjectSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSubjectSuggestions(false), 200)}
                className="w-full bg-slate-50 border-2 border-slate-200 text-slate-800 font-bold placeholder:text-slate-400 focus:border-rose-400 rounded-2xl pl-11 pr-4 py-4 text-sm outline-none transition-all focus:bg-white"
              />
            </div>

            {/* Subject Suggestions Dropdown */}
            {showSubjectSuggestions && filteredSuggestions.length > 0 && subject && (
              <div className="absolute left-0 right-0 mt-2 bg-white border-2 border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden max-h-48 overflow-y-auto">
                {filteredSuggestions.map((s, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      setSubject(s);
                      setShowSubjectSuggestions(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs text-slate-700 font-bold hover:bg-rose-50 hover:text-rose-500 transition-colors"
                  >
                    💡 {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Zipcode Field */}
          <div className="md:col-span-3">
            <label className="block text-xs font-black text-slate-600 uppercase tracking-widest mb-2 italic">
              2. Zipcode
            </label>
            <div className="relative font-sans">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-rose-500" />
              <input
                type="text"
                maxLength={5}
                placeholder="e.g. 10001"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value.replace(/\D/g, ""))}
                className="w-full bg-slate-50 border-2 border-slate-200 text-slate-800 font-bold placeholder:text-slate-400 focus:border-rose-400 rounded-2xl pl-11 pr-4 py-4 text-sm outline-none transition-all focus:bg-white"
              />
            </div>
          </div>

          {/* Group Type Selector */}
          <div className="md:col-span-3">
            <label className="block text-xs font-black text-slate-600 uppercase tracking-widest mb-2 italic">
              3. Attendance format
            </label>
            <div className="relative font-sans">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-rose-500" />
              <select
                value={groupType}
                onChange={(e) => setGroupType(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-200 text-slate-800 font-bold focus:border-rose-400 rounded-2xl pl-11 pr-10 py-4 text-sm outline-none transition-all cursor-pointer appearance-none bg-white [&>option]:bg-white"
              >
                <option value="all">All Available Tutors</option>
                <option value="online">Online Specialists Only</option>
                <option value="personal">In-Person Sessions Only</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                <svg className="fill-current h-4 w-4 text-rose-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="md:col-span-2 flex items-end">
            <button
              type="submit"
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-black px-4 py-4 rounded-xl shadow-lg shadow-rose-250 hover:shadow-rose-300 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer border-b-4 border-rose-800"
            >
              <Search className="h-4.5 w-4.5 stroke-[2.5]" />
              <span className="font-sans font-bold uppercase text-xs tracking-wider">Search Now</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export type { SearchFormProps };
