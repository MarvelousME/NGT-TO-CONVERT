import React from "react";

interface LogoProps {
  className?: string;
  showSlogan?: boolean;
}

export default function Logo({ className = "", showSlogan = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* High-Fidelity Vector Logo Illustration matching user specification attachment */}
      <svg
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-16 h-16 shrink-0 filter drop-shadow-md"
      >
        {/* Open Book Background Cover shadow & layers */}
        <path
          d="M256 360C280 340 330 320 400 320C415 320 430 322 440 325V125C430 122 415 120 400 120C330 120 280 140 256 160C232 140 182 120 112 120C97 120 82 122 72 125V325C82 322 97 320 112 320C182 320 232 340 256 360Z"
          fill="#1d4ed8" /* Solid Royal Blue Book Cover */
        />
        <path
          d="M256 352C278 332 328 312 396 312C410 312 422 314 430 317V117C422 114 410 112 396 112C328 112 278 132 256 152C234 132 184 112 116 112C102 112 90 114 82 117V317C90 314 102 312 116 312C184 312 234 332 256 352Z"
          fill="#2563eb" /* Lighter Blue Top Plate */
        />

        {/* Dense page stacks effects */}
        <path
          d="M256 345C275 325 322 305 388 305C401 305 413 307 420 310V113C413 110 401 108 388 108C322 108 275 128 256 148C237 128 190 108 124 108C111 108 99 110 92 113V310C99 307 111 305 124 305C190 305 237 325 256 345Z"
          fill="#e2e8f0"
        />

        {/* Real sheets of white paper with page divider curves */}
        <path
          d="M256 338C272 318 316 298 380 298C392 298 404 300 410 302V108C404 106 392 104 380 104C316 104 272 124 256 144C240 124 196 104 132 104C120 104 108 106 102 108V302C108 300 120 298 132 298C196 298 240 318 256 338Z"
          fill="url(#pageGradient)"
        />

        {/* Inner book bindings spine */}
        <path
          d="M252 145V348C252 352.4 253.8 356 256 356C258.2 356 260 352.4 260 348V145C260 140.6 258.2 137 256 137C253.8 137 252 140.6 252 145Z"
          fill="#172554"
        />

        {/* Tilted Graduation Cap perched on top left of the book */}
        <g id="graduationCap" transform="translate(-10, -5)">
          {/* Mortar board bottom band cap dome */}
          <path
            d="M115 170 C115 195, 175 210, 200 190"
            stroke="#1e3a8a"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M125 178 C125 198, 168 212, 192 195"
            stroke="#3b82f6"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Golden/Green hanging Tassel string & tassel end badge */}
          {/* We use green tassel (#15803d) matching the NextGen logo green tassel color */}
          <path
            d="M165 140 Q 215 150, 205 195"
            stroke="#15803d"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tassel fringe bob */}
          <path
            d="M205 195 L200 205 L210 205 Z"
            fill="#16a34a"
            stroke="#15803d"
            strokeWidth="1"
          />

          {/* Floating Diamond Top cap plate tilted */}
          <path
            d="M162 108L240 142L162 176L84 142Z"
            fill="#1e3a8a" /* Deep Blue Board bottom shadow */
          />
          <path
            d="M162 103L240 137L162 171L84 137Z"
            fill="#2563eb" /* Royal Blue Board Face */
          />

          {/* Board center button */}
          <circle cx="162" cy="137" r="5" fill="#15803d" />
        </g>

        {/* Gradients */}
        <defs>
          <linearGradient id="pageGradient" x1="102" y1="221" x2="410" y2="221" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="42%" stopColor="#f8fafc" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="58%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>
      </svg>

      <div className="flex flex-col">
        {/* NextGen Tutors Brand Name text in exact brand color arrangement */}
        <h1 className="text-2xl sm:text-3xl font-serif font-black text-[#15803d] tracking-tight uppercase leading-none">
          NextGen<span className="text-[#15803d]"> Tutors</span>
        </h1>
        {showSlogan ? (
          <p className="text-[10px] font-sans font-extrabold text-[#16a34a] tracking-widest mt-1 uppercase leading-none">
            Next Level Learning
          </p>
        ) : (
          <p className="text-[9px] font-sans font-bold text-slate-400 mt-1 uppercase leading-none">
            Grade 1 – Tertiary • Online & In-Person
          </p>
        )}
      </div>
    </div>
  );
}
