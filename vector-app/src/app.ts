import express from "express";
import searchRoutes from "./routes/search.routes";
import { ENV } from "./config/env";

const app = express();
app.use(express.json());

app.use("/api", searchRoutes);

app.listen(ENV.PORT, () => {
  console.log(`🚀 Server running on http://localhost:${ENV.PORT}`);
});
