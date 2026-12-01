
import mongoose from "mongoose";
import { MONGO_URI } from "../env";

const connectDB = async (): Promise<void> => {
  try{
      await mongoose.connect(MONGO_URI);
  } catch (error) {
      console.error("Failed to connect to MongoDB:", error);
      process.exit(1);
  }
};

export default connectDB;