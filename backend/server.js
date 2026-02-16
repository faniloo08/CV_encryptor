// server.js
import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";
import cors from "cors";

dotenv.config();
const app = express();
// Autoriser seulement ton frontend
app.use(cors({
  origin: 'https://cv-encryptor.vercel.app'
}));

app.use(cors());
app.use(express.json({ limit: "50mb" })); // allow large base64 payloads

const OPENROUTER_API_KEY_2 = process.env.OPENROUTER_API_KEY_2;
if (!OPENROUTER_API_KEY_2) {
  console.warn("Missing OPENROUTER_API_KEY_2 in .env");
}

app.options('*', cors()); // autorise toutes les pré-requêtes

app.post("/api/extract-images", async (req, res) => {
  try {
    const { imagesBase64, hints } = req.body;
    if (!Array.isArray(imagesBase64) || imagesBase64.length === 0) {
      return res.status(400).json({ error: "Missing imagesBase64" });
    }

    // Build messages content: first a textual instruction, then all images
    const systemPrompt = `
Tu es un expert pour extraire les informations d'un CV (profil francophone). 
Analyse l'ensemble des images (pages du CV) et renvoie STRICTEMENT un JSON valide au format suivant :
{
  "firstName": "",
  "lastName": "",
  "email": "",
  "phone": "",
  "title": "",
  "description": "",
  "experiences": [
    { "title": "", "company": "", "period": "", "missions": ["", ""] }
  ],
  "formations": [
    { "title": "", "school": "", "year": "" }
  ],
  "tools": [""]
}
Conserve l'ordre des expériences tel qu'elles apparaissent sur le CV (de haut en bas).
Réponds UNIQUEMENT avec le JSON, sans explications.
${hints ? "\nContexte/Aide: " + hints : ""}
`.trim();

    // Prepare content array for OpenRouter: one text then many image_url items
    const contentArray = [];
    contentArray.push({ type: "text", text: systemPrompt });

    // Note: OpenRouter accepts image URLs; many endpoints accept data URLs (base64)
    // We'll include each page as an image_url with base64 data: "data:image/png;base64,..."
    imagesBase64.forEach((b64, idx) => {
      contentArray.push({
        type: "image_url",
        image_url: {
          url: b64 // data URL already
        }
      });
    });

    const body = {
      model: "google/gemini-2.5-flash-lite",
      messages: [
        {
          role: "user",
          content: contentArray
        }
      ],
      max_tokens: 4000
    };

    // Send request to OpenRouter
    const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY_2}`,
        "Content-Type": "application/json",
        // optionally add referer/title headers if you want rankings analytics
        // "HTTP-Referer": "https://your-site.example",
        // "X-Title": "Your App"
      },
      body: JSON.stringify(body)
    });

    const data = await resp.json();
    // handle rate-limit or provider errors
    if (data.error) {
      console.error("OpenRouter error:", data);
      return res.status(502).json({ error: "LLM provider error", details: data });
    }

    const textResponse = data.choices?.[0]?.message?.content;
    if (!textResponse) {
      return res.status(500).json({ error: "No LLM content" });
    }

    // extract first JSON-looking substring (robust against extra text)
    const match = textResponse.match(/\{[\s\S]*\}/);
    if (!match) {
      // Return the raw response for debugging
      return res.status(500).json({ error: "No JSON found in LLM response", raw: textResponse });
    }

    const json = JSON.parse(match[0]);
    return res.json({ data: json, raw: textResponse });

  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Server failure", details: err.message || err });
  }
});

import multer from "multer";
const upload = multer({ storage: multer.memoryStorage() });

app.post("/api/extract-cv-upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Convert buffer to base64
    const base64File = req.file.buffer.toString("base64");
    const hints = req.body.hints || "";

    const systemPrompt = `
Tu es un expert pour extraire les informations d'un CV (profil francophone).
Analyse ce PDF et renvoie STRICTEMENT un JSON valide au format suivant :
{
  "firstName": "",
  "lastName": "",
  "email": "",
  "phone": "",
  "title": "",
  "description": "",
  "experiences": [
    { "title": "", "company": "", "period": "", "missions": ["", ""] }
  ],
  "formations": [
    { "title": "", "school": "", "year": "" }
  ],
  "tools": [""]
}
Conserve l'ordre des expériences tel qu'elles apparaissent sur le CV (de haut en bas).
Réponds UNIQUEMENT avec le JSON, sans explications.
${hints ? "\nContexte/Aide: " + hints : ""}
`.trim();

    const body = {
      model: "google/gemini-2.5-flash-lite",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: systemPrompt },
            {
              type: "image_url",
              image_url: {
                url: `data:application/pdf;base64,${base64File}`
              }
            }
          ]
        }
      ],
      max_tokens: 4000
    };

    const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY_2}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await resp.json();
    if (data.error) {
      console.error("OpenRouter error:", data);
      return res.status(502).json({ error: "LLM provider error", details: data });
    }

    const textResponse = data.choices?.[0]?.message?.content;
    if (!textResponse) {
      return res.status(500).json({ error: "No LLM content" });
    }

    const match = textResponse.match(/\{[\s\S]*\}/);
    if (!match) {
      return res.status(500).json({ error: "No JSON found in LLM response", raw: textResponse });
    }

    const json = JSON.parse(match[0]);
    return res.json({ data: json });

  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: "Server failure", details: err.message || err });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server listening on https://cv-encryptor.onrender.com`));
