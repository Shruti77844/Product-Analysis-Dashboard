import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5000",
    "X-Title": "Product Analysis App"
  }
});

// -------------------- ANALYSIS API --------------------
app.post("/analyze", async (req, res) => {
  try {
    console.log("Request received:", req.body);

    const { product, users, problem } = req.body;

    const prompt = `Analyze ${product} for ${users}`;

    const response = await openai.chat.completions.create({
      model: "mistralai/mistral-7b-instruct",
      messages: [{ role: "user", content: prompt }],
    });

    console.log("AI RESPONSE:", response);

    res.json({
      result: response.choices[0].message.content,
    });

  } catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({ error: "Analysis failed" });
  }
});

// -------------------- COMPARISON API --------------------
app.post("/compare", async (req, res) => {
  try {
    const { p1, p2 } = req.body;

    const prompt = `
    Compare "${p1}" and "${p2}" based on:

    - UI/UX
    - Pricing
    - Performance
    - Features
    - Customer satisfaction
    - Innovation

    Give output in table-like format with clear comparison points.
    `;

    const response = await openai.chat.completions.create({
       model: "mistralai/mistral-7b-instruct",
      messages: [{ role: "user", content: prompt }],
    });

    res.json({
      result: response.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Comparison failed" });
  }
});

// -------------------- SERVER --------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});