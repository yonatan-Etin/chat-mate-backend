import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

const startServer = async (): Promise<void> => {
  const port = process.env.PORT 
  const mongoURI = process.env.MONGODB_URI;
  if (mongoURI === undefined) {
    throw new Error("MONGODB_URI is required");
  }

  await mongoose.connect(mongoURI);

  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });
}

startServer().catch((error: unknown) => {
  console.error("Failed to start API", error);
  process.exitCode = 1;
});