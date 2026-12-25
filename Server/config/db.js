import mongoose from "mongoose";

export default async function connectDB() {
  const mongoUri = process.env.MONGODB_URI || process.env.MOGOSE_URI;

  if (!mongoUri) {
    throw new Error("Set MONGODB_URI or MOGOSE_URI in Server/.env");
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
  } catch (error) {
    throw new Error(`MongoDB connection failed (${error.name})`, {
      cause: error,
    });
  }

  console.log("MongoDB Atlas connected successfully");
}
