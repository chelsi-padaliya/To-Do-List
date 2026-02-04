import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error("Please add your MongoDB URI to .env.local");
}

let isConnected = false;

export async function connectDB() {
  if (isConnected) {
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: "app",
    });
    isConnected = true;
    console.log("MongoDB connected with Mongoose");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}
