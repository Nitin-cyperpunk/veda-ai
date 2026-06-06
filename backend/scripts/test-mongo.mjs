import { config } from "dotenv";
import mongoose from "mongoose";

config();

async function main() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.log("MONGODB_URI not loaded from .env");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
    await mongoose.connection.db?.command({ ping: 1 });
    console.log("MongoDB connected successfully");
    console.log("Ping: OK");
    console.log("Database:", mongoose.connection.name);
  } catch (error) {
    console.log("MongoDB connection FAILED");
    console.log("Error:", error instanceof Error ? error.message : error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

main();
