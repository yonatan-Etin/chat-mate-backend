import mongoose from "mongoose";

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