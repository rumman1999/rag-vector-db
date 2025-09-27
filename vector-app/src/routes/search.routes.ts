import { Router } from "express";
import { generateEmbedding } from "../embeddings/openai";
import { insertDocument, searchSimilar, initCollection } from "../services/vector.service";

const router = Router();

// Setup collection once
initCollection(1536); // OpenAI embedding vector size = 1536
router.get("/test", async (req, res) => {
  res.json({ message: "Api Running Success" });
});

// Insert new text
router.post("/add", async (req, res) => {
  const { id, text } = req.body;

  const embedding = await generateEmbedding(text);
  await insertDocument(id, embedding, text);

  res.json({ message: "Inserted successfully", text });
});

// Search similar text
router.post("/search", async (req, res) => {
  const { query } = req.body;

  const queryEmbedding = await generateEmbedding(query);
  const results = await searchSimilar(queryEmbedding, 3);

  res.json(results);
});

export default router;
