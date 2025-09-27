import { QdrantClient } from "@qdrant/js-client-rest";
import { ENV } from "./env";

export const qdrantClient = new QdrantClient({
  url: ENV.QDRANT_URL,
});
