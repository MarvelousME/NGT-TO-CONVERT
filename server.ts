import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { INITIAL_TUTORS } from "./src/data";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let geminiClient: any = null;

function getGeminiClient() {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      console.warn("GEMINI_API_KEY environment variable is not defined or is placeholder. System will run in realistic fallback mode.");
      return null;
    }
    try {
      geminiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });
    } catch (err) {
      console.error("Failed to initialize GoogleGenAI client:", err);
      return null;
    }
  }
  return geminiClient;
}

// REST Endpoint: Get initial tutors
app.get("/api/tutors", (req, res) => {
  res.json(INITIAL_TUTORS);
});

// REST Endpoint: Gemini AI Study Advisor & Tutor Matchmaker Chat
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  const ai = getGeminiClient();

  if (!ai) {
    // Elegant system-themed fallback response when API key is missing
    const reply = generateStaticFallbackReply(message);
    return res.json({ text: reply });
  }

  try {
    // Format our mock database of tutors into context for the LLM
    const tutorContext = INITIAL_TUTORS.map(t => 
      `- Name: ${t.name}, Subjects: ${t.subjects.join(", ")}, Rating: ${t.rating} (${t.reviewsCount} reviews), Hourly Rate: $${t.hourlyRate}/hr, Format: ${t.groupType}, Degree: ${t.degree}, Expertise: ${t.expertise}, Bio: ${t.bio}`
    ).join("\n");

    const systemInstruction = 
      `You are SmartHead AI, the lead Academic Advisor & Tutor Matchmaker for the SmartHead Tutoring Platform. ` +
      `Your goal is to answer learning questions, solve academic doubt, and match students with the best matching tutors from our exclusive network. ` +
      `Below is the list of active tutors you can recommend. Always refer back to them by name and state their hourly fees ($30 to $40/hr) and format (online, personal, or both) when making a recommendation!\n\n` +
      `### Active Tutor Directory:\n${tutorContext}\n\n` +
      `Be warm, supportive, incredibly articulate, and structured. Encourage students to achieve their best. ` +
      `If a student asks to schedule or book a lesson, politey remind them they can click the "Book Tutor" button right on the tutor's profile card on the web page to open our interactive booking scheduler.`;

    // Make content call to Gemini
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      });
    }

    // Add current user prompt
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    const textReply = response.text || "I apologize, but I couldn't formulate a suggestion at the moment. Please let me know how else I can support you.";
    return res.json({ text: textReply });
  } catch (error: any) {
    console.error("Gemini API Error in advisor route:", error);
    const fallbackReply = generateStaticFallbackReply(message);
    return res.json({ 
      text: `[Connecting you as guest] ${fallbackReply}`,
      error: error.message
    });
  }
});

// Helper for offline matching mode (Failsafe)
function generateStaticFallbackReply(query: string): string {
  const q = query.toLowerCase();
  
  // Custom smart rules based on keyword analysis
  if (q.includes("coding") || q.includes("python") || q.includes("program") || q.includes("javascript")) {
    return "I recommend matching with **Taylor Jones** ($34/hr) or **Marcus Chen** ($40/hr). Marcus holds an M.S. in Theoretical Physics and designs step-by-step algorithms in Python, while Taylor Jones has B.S. in Applied Chemistry & CS and focuses on React/Web dev. You can click 'View Profile' or 'Book' on their cards to schedule an online or personal session!";
  }
  if (q.includes("math") || q.includes("calculus") || q.includes("algebra") || q.includes("physics")) {
    return "For numbers and science, **Marcus Chen** ($40/hr, holds an M.S.) is an absolute master of Calculus, Physics, and mechanics. Alternatively, **Steven Collins** ($34/hr) covers High School level algebra and SAT prep beautifully. You can book an online or in-person session directly via their calendar on the platform!";
  }
  if (q.includes("spanish") || q.includes("history") || q.includes("architecture")) {
    return "You should absolutely meet **Sharon Brown** ($30/hr, holds a Master of Architecture)! She is an online specialist fluent in Spanish, teaches Revit modeling, history context, and high-school Spanish tutoring. Give her profile a look!";
  }
  if (q.includes("english") || q.includes("writing") || q.includes("grammar")) {
    return "Our prime coordinator for literary skills is **Steven Collins** ($34/hr) who has a B.A. in English Lit & Marketing. He covers academic composition, grammar, and creative writing. Another solid online option is **Elena Rodriguez** ($28/hr) focusing on public speaking and bilingual fluency.";
  }
  if (q.includes("business") || q.includes("marketing") || q.includes("accounting")) {
    return "We have incredible business specialists! **David Kim** ($35/hr) is a licensed CPA handling financial math and bookkeeping queries. Also, **Steven Collins** ($34/hr) teaches core marketing fundamentals for entrepreneurs. Explore their availability blocks on the dashboard!";
  }

  return "Hi! I am the SmartHead AI Matchmaker. Tell me about your academic goals, what subjects you need help with (like Coding, Chemistry, Calculus, or Spanish), or whether you prefer online/personal sessions, and I'll match you with the perfect specialized tutor instantly!";
}

// Setup full-stack dev server or static file production serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SmartHead Server running on port ${PORT}`);
  });
}

startServer();
