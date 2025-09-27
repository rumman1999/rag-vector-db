import OpenAI from "openai";
import { ENV } from "../config/env";

const openai = new OpenAI({ apiKey: ENV.OPENAI_API_KEY });

export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small", // good balance between speed/accuracy
    input: text,
  });

  return response.data[0].embedding;
}
