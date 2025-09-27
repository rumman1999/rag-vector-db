import { qdrantClient } from "../config/qdrantClient";

const COLLECTION_NAME = "documents";

// Ensure collection exists
export async function initCollection(vectorSize: number) {
  const exists = await qdrantClient.getCollections();
  const alreadyExists = exists.collections?.some(c => c.name === COLLECTION_NAME);

  if (!alreadyExists) {
    await qdrantClient.createCollection(COLLECTION_NAME, {
      vectors: { size: vectorSize, distance: "Cosine" },
    });
    console.log(`✅ Created collection: ${COLLECTION_NAME}`);
  }
}

// Insert a new text + vector
export async function insertDocument(id: number, vector: number[], text: string) {
  await qdrantClient.upsert(COLLECTION_NAME, {
    points: [{ id, vector, payload: { text } }],
  });
}

// Search by vector
export async function searchSimilar(vector: number[], limit = 3) {
  return qdrantClient.search(COLLECTION_NAME, { vector, limit });
}
