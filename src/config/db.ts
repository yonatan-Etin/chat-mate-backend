
const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI;
  if (mongoURI === undefined) {
    throw new Error("MONGODB_URI is required");
  }
}

export default connectDB;