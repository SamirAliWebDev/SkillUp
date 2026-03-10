import express from "express";
import { createServer as createViteServer } from "vite";
import Groq from "groq-sdk";
import dotenv from "dotenv";
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRole) {
  console.warn('Supabase URL or Service Role Key is missing. Check your environment variables.');
}

export const supabase = createClient(supabaseUrl || '', supabaseServiceRole || '');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for quiz generation
  app.post("/api/generate-quiz", async (req, res) => {
    const { lectureContent } = req.body;
    
    if (!lectureContent) {
      return res.status(400).json({ error: "lectureContent is required" });
    }

    try {
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "Generate a logic quiz (10 MCQs, 1 Truth Table) from the lecture. Output JSON only."
          },
          {
            role: "user",
            content: `Lecture: ${lectureContent}
            
            JSON Schema:
            {
              "mcqs": [{"question": "str", "options": ["str"], "correctAnswer": 0}],
              "truthTableTask": {
                "expression": "str",
                "variables": ["str"],
                "expectedTable": {"headers": ["str"], "rows": [["str"]]}
              }
            }`
          }
        ],
        model: "llama-3.1-8b-instant",
        temperature: 0.1,
        response_format: { type: "json_object" }
      });

      const responseText = completion.choices[0]?.message?.content || "{}";
      res.json(JSON.parse(responseText));
    } catch (error) {
      console.error("Groq API Error:", error);
      res.status(500).json({ error: "Failed to generate quiz with Groq" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
