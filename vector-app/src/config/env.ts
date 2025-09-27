import dotenv from "dotenv";
dotenv.config();

export const ENV = {
  PORT: process.env.PORT || 5000,
  QDRANT_URL: process.env.QDRANT_URL || "http://localhost:6333",
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",
};
