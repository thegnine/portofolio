import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (e) {
      console.error("Failed to initialize GoogleGenAI client:", e);
    }
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "20mb" }));

  // Health API
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Translate API endpoint
  app.post("/api/translate", async (req, res) => {
    try {
      const { text, targetLang = "en", context = "CV & Portfolio" } = req.body;
      if (!text || typeof text !== "string") {
        return res.status(400).json({ error: "Text is required" });
      }

      const ai = getAI();
      if (!ai) {
        // Simple intelligent fallback translation for common portfolio terms
        return res.json({
          translatedText: text,
          isFallback: true,
          message: "Gemini API key not configured, using original text."
        });
      }

      const prompt = `You are a professional resume, CV, and corporate portfolio translator. 
Translate the following Indonesian text into natural, high-impact, professional ${targetLang === "en" ? "English" : targetLang} suitable for executive business development, store operations, and career accomplishments. 
Do not add conversational fluff or commentary. Output ONLY the translated text.

Context: ${context}
Indonesian Text:
"""
${text}
"""`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const translated = response.text ? response.text.trim() : text;
      return res.json({ translatedText: translated, isFallback: false });
    } catch (error: any) {
      console.error("Error during translation:", error);
      return res.status(500).json({
        error: error?.message || "Translation failed",
        fallbackText: req.body?.text || ""
      });
    }
  });

  // AI Polish / Refine API endpoint
  app.post("/api/polish", async (req, res) => {
    try {
      const { text, field = "about", lang = "id" } = req.body;
      if (!text) {
        return res.status(400).json({ error: "Text is required" });
      }

      const ai = getAI();
      if (!ai) {
        return res.json({ polishedText: text, isFallback: true });
      }

      const prompt = `You are an expert executive resume writer and personal branding coach.
Enhance and elevate the following ${lang === "id" ? "Indonesian" : "English"} portfolio ${field} text. 
Make it punchy, professional, and result-oriented while preserving all factual truth and key career details.
Output ONLY the polished text.

Input Text:
"""
${text}
"""`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const polished = response.text ? response.text.trim() : text;
      return res.json({ polishedText: polished });
    } catch (error: any) {
      console.error("Error during polish:", error);
      return res.status(500).json({ error: error?.message || "Refinement failed" });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
