// NextGen Tutors Application Shared Data & Types

export interface Tutor {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  reviewsCount: number;
  subjects: string[];
  hourlyRate: number;
  groupType: "online" | "personal" | "both";
  bio: string;
  degree: string;
  expertise: string;
  zipcode: string;
  availability: {
    [day: string]: string[]; // e.g. "Monday": ["09:00 - 10:00", "14:00 - 15:00"]
  };
}

export interface Subject {
  id: string;
  name: string;
  group: "stem" | "humanities" | "languages" | "business" | "other";
  description: string;
  iconName: string; // Lucide icon name mapping
}

export interface Testimonial {
  id: string;
  author: string;
  age: number;
  title: string;
  quote: string;
  avatarUrl: string;
}

export interface Booking {
  id: string;
  tutorId: string;
  tutorName: string;
  subject: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  studentName: string;
  studentEmail: string;
  groupType: "online" | "personal";
  status: "approved" | "pending" | "cancelled";
  price: number;
}

export const SUBJECTS: Subject[] = [
  { id: "math", name: "Mathematics", group: "stem", description: "CAPS & IEB Pure Math (Gr 1-12) & Matric Prep", iconName: "Binary" },
  { id: "english", name: "English HL", group: "humanities", description: "English Home Language, Essays & Literature Study", iconName: "BookOpen" },
  { id: "chem", name: "Physical Sciences", group: "stem", description: "Physics & Organic Chemistry Curriculum Training", iconName: "FlaskConical" },
  { id: "coding", name: "Coding & Python", group: "stem", description: "IT/CAT High School projects, Scratch & Python foundations", iconName: "Code" },
  { id: "accounting", name: "Accounting", group: "business", description: "Gr 10-12 bookkeeping, ledgers & financial equations", iconName: "Coins" },
  { id: "afrikaans", name: "Afrikaans FAL", group: "languages", description: "Afrikaans First Additional Language speaking & grammar", iconName: "Languages" },
  { id: "lifesciences", name: "Life Sciences", group: "stem", description: "IEB & CAPS Biology, cellular structures & evolution models", iconName: "Sparkles" },
  { id: "economics", name: "Economics", group: "business", description: "Macroeconomics, microeconomics & market systems", iconName: "Briefcase" },
  { id: "history", name: "History", group: "humanities", description: "South African & Global History essay coaching", iconName: "Globe" },
  { id: "business", name: "Business Studies", group: "business", description: "Corporate models, business structures & management", iconName: "Briefcase" },
  { id: "lifetheme", name: "Life Orientation", group: "humanities", description: "Career guidance, study skills & exam strategies", iconName: "MessageSquareText" },
  { id: "stats", name: "Statistics (Tertiary)", group: "stem", description: "Varsity stats, hypothesis testing & data analysis", iconName: "Compass" },
];

export const INITIAL_TUTORS: Tutor[] = [
  {
    id: "lindiwe-nkosi",
    name: "Lindiwe Nkosi",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=300",
    rating: 5.0,
    reviewsCount: 38,
    subjects: ["Physical Sciences", "Coding & Python", "Mathematics"],
    hourlyRate: 320,
    groupType: "both",
    bio: "Ex-Wits software engineer & CAPS physical sciences major with 6+ years of combining interactive science tutoring with computer coding fundamentals. Dedicated to boosting student marks from Grade 8-12.",
    degree: "B.Sc in Applied Mathematics & Computer Science (Wits)",
    expertise: "Organic Chemistry, Physics, and React/Web foundations",
    zipcode: "2196", // Sandton
    availability: {
      "Monday": ["10:00 AM - 11:00 AM", "2:00 PM - 3:00 PM"],
      "Wednesday": ["1:00 PM - 2:00 PM", "4:00 PM - 5:00 PM"],
      "Friday": ["9:00 AM - 10:00 AM", "3:00 PM - 4:00 PM"],
    }
  },
  {
    id: "johan-vz",
    name: "Johan van der Merwe",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300&h=300",
    rating: 4.8,
    reviewsCount: 45,
    subjects: ["English HL", "Economics", "History"],
    hourlyRate: 300,
    groupType: "personal",
    bio: "Passionate IEB educator and Stellenbosch graduate specializing in essay planning, grammar, and high school history. Focuses on confidence coaching and step-by-step exam strategies.",
    degree: "B.A. in English & Economics (Stellenbosch)",
    expertise: "English Creative Writing, IEB exam prep & Economics essays",
    zipcode: "7441", // Blouberg / Cape Town
    availability: {
      "Tuesday": ["11:05 AM - 12:05 PM", "3:00 PM - 4:00 PM"],
      "Thursday": ["2:10 PM - 3:10 PM", "6:00 PM - 7:00 PM"],
    }
  },
  {
    id: "karabo-molefe",
    name: "Karabo Molefe",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300",
    rating: 4.95,
    reviewsCount: 52,
    subjects: ["Mathematics", "Physical Sciences", "Statistics (Tertiary)"],
    hourlyRate: 500,
    groupType: "both",
    bio: "UCT Honors graduate in Theoretical Physics. I break down difficult algebra, calculus, and mechanics principles into simple building blocks that high schoolers and university undergrads find incredibly intuitive.",
    degree: "B.Sc (Hons) in Theoretical Physics (UCT)",
    expertise: "Advanced Calculus, Mechanical Dynamics, Varsity Stats",
    zipcode: "2001", // Johannesburg
    availability: {
      "Monday": ["9:05 AM - 10:35 AM", "2:00 PM - 3:30 PM"],
      "Tuesday": ["10:00 AM - 11:30 AM", "4:30 PM - 6:00 PM"],
      "Thursday": ["1:00 PM - 2:30 PM", "5:00 PM - 6:30 PM"],
    }
  },
  {
    id: "priya-govender",
    name: "Priya Govender",
    imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300&h=300",
    rating: 4.9,
    reviewsCount: 29,
    subjects: ["Accounting", "Business Studies", "Afrikaans FAL"],
    hourlyRate: 320,
    groupType: "online",
    bio: "Licenced SA accountant and educator, expert in tutoring EMS and senior CAPS/IEB accounting standards. Teaches bookkeeping formulas with highly visual spreadsheet templates.",
    degree: "B.Com in Accounting (University of KwaZulu-Natal)",
    expertise: "Ledgers, trial balances, and Grade 11-12 business studies",
    zipcode: "4001", // Durban
    availability: {
      "Wednesday": ["11:00 AM - 12:00 PM", "2:00 PM - 3:00 PM"],
      "Friday": ["1:00 PM - 2:00 PM", "4:00 PM - 5:00 PM"],
      "Sunday": ["10:00 AM - 11:30 AM"],
    }
  },
  {
    id: "sipho-dube",
    name: "Sipho Dube",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300&h=300",
    rating: 4.75,
    reviewsCount: 19,
    subjects: ["Life Sciences", "Mathematics", "Afrikaans FAL"],
    hourlyRate: 300,
    groupType: "personal",
    bio: "University of Pretoria medical student. Helping Grade 10-12 learners master biology, cellular systems, and math fundamentals through custom memory tricks and past assessment papers.",
    degree: "MBChB Candidate (University of Pretoria)",
    expertise: "Human Anatomy, Genetics, and Afrikaans comprehension drills",
    zipcode: "0002", // Pretoria Central
    availability: {
      "Thursday": ["3:00 PM - 4:00 PM", "5:00 PM - 6:00 PM"],
      "Friday": ["2:00 PM - 3:00 PM", "6:00 PM - 7:00 PM"],
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testim_brian",
    author: "Brian Woods",
    age: 21,
    title: "It Was Really Interesting",
    quote: "Before I used to think that studying with a tutor means you're not good enough, or that there is not enough time and knowledge for you during the regular study. However, now I understand how great it is to learn additionally!",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: "testim1",
    author: "Naledi Maduna",
    age: 18,
    title: "Boosted my marks to a distinction!",
    quote: "Lindiwe's lessons changed how I view Pure Mathematics! I went from a 54% to obtaining a distinction in my final IEB Matric results. Our recorded sessions were a lifesaver for last-minute revisions.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: "testim_francis",
    author: "Francis White",
    age: 27,
    title: "I Enjoyed Every Lesson",
    quote: "I am grateful for your wonderful job! Your tutors are the best, and I am completely satisfied with the level of professional teaching. I recommend these courses to everyone, and wish you, guys, luck with the new studies!",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: "testim2",
    author: "Hennie Swart",
    age: 44,
    title: "The vetting checklist gave us absolute peace of mind",
    quote: "Finding safe at-home tutors in Johannesburg is usually stressful. But NextGen's mandatory ID and police background clearance badges meant we could trust Johan van der Merwe completely. Our son enjoyed every lesson!",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: "testim_pamela",
    author: "Pamela Raymond",
    age: 36,
    title: "My dream has come true!",
    quote: "My dream has come true! I was able to start working on getting my degree, and if it wasn't for your help, it would have taken me quite some time to reach the goal. Thank you very much, and please, continue your great job!",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export const HOTSPOTS = [
  { id: "hot1", top: "25%", left: "48%", label: "Johannesburg HQ Base", count: "3,200+ Vetted Tutors" },
  { id: "hot2", top: "52%", left: "42%", label: "Western Cape Hub", count: "1,850+ Vetted Tutors" },
  { id: "hot3", top: "45%", left: "54%", label: "KwaZulu-Natal Circle", count: "1,100+ Vetted Tutors" },
  { id: "hot4", top: "35%", left: "49%", label: "Pretoria Networks", count: "1,500+ Vetted Tutors" },
  { id: "hot5", top: "62%", left: "45%", label: "Eastern Cape Hub", count: "720+ Vetted Tutors" },
  { id: "hot6", top: "40%", left: "46%", label: "Free State Center", count: "650+ Vetted Tutors" },
];
