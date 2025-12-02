import { GoogleGenAI } from "@google/genai";

// The client will automatically read GEMINI_API_KEY from the environment
const client = new GoogleGenAI({});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: "Server not configured",
      details: "GEMINI_API_KEY is missing",
    });
  }

  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array is required" });
    }

    // Convert OpenAI-style messages to Gemini "contents"
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    // Add system message as first content
    contents.unshift({
      role: "user",
      parts: [
        {
          text:
            "You are a friendly AI tutor helping college students with their course questions. " +
            "Explain concepts in simple language, step by step, and use short examples. " +
            "If the question is not related to studies or courses, answer briefly and bring the topic back to academics.",
        },
      ],
    });

    const result = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
    });

    const reply = result.response?.text() || "Sorry, I could not generate an answer. Please try again.";

    return res.status(200).json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return res.status(500).json({
      error: "Something went wrong while talking to the AI.",
      details: error.message || "Unknown error",
    });
  }
}
