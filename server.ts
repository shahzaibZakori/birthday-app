import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client safely with standard options
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("GEMINI_API_KEY environment variable is missing.");
}

// Full-stack health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", apiAvailable: !!ai });
});

// Gemini API endpoint to write a beautiful love letter or poem
app.post("/api/gemini/poem", async (req, res) => {
  try {
    const { partnerName, style, customVibe, relationshipLength } = req.body;

    if (!ai) {
      return res.status(503).json({
        error: "Gemini API is currently unavailable. Please verify the API key is configured.",
      });
    }

    const prompt = `Write a beautiful, deeply touching, and incredibly romantic birthday poem or love letter for my girlfriend named ${partnerName || "my love"}.
    Style of writing: ${style || "dreamy and poetic"}.
    Mood/Vibe: ${customVibe || "sweet and affectionate"}.
    Our history/time together: ${relationshipLength || "some wonderful time"}.
    Make it feel deeply personal, sweet, warm, and highly expressive. Keep the length moderate (around 3 to 4 stanzas or 15-20 lines) so it looks beautiful on a digital parchment paper. Don't use generic cliches, make it elegant and heartwarming. Include a title at the very beginning and sign it off beautifully. Avoid using markdown formatting blocks in the poem body itself; plain text with natural spacing is preferred.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an award-winning romantic poet, crafting highly personalized, evocative, and deeply affectionate custom birthday letters and poems.",
      },
    });

    const poemText = response.text || "Could not generate poem. My heart is full of love, but the words are hiding!";
    res.json({ text: poemText });
  } catch (error: any) {
    console.error("Error generating poem with Gemini:", error);
    res.status(500).json({ error: error?.message || "Internal Server Error in Gemini API proxy" });
  }
});

// Start server and handle Vite middleware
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
    // SPA routing
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
