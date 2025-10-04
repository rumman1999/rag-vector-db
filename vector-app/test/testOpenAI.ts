import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// Initialize OpenAI client
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function testOpenAIKey() {
  try {
    // Minimal request: list your available models
    const models = await openai.models.list();
    console.log("✅ OpenAI key is working. Available models:");
    models.data.forEach((model) => console.log("-", model.id));
  } catch (error) {
    console.error("❌ OpenAI key failed:", error);
  }
}
