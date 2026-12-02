process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
import app from "./app.js";
import connectDB from "./config/db.js";
import { PORT } from "./env.js";

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error: unknown) => {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
  });
