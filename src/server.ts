process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
import app from "./app.js";
import connectDB from "./config/db";
import { PORT } from "./.env";

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});
