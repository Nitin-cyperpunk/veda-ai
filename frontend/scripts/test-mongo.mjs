import { config } from "dotenv";
import { MongoClient } from "mongodb";

config();

async function main() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.log("MONGODB_URI not loaded from .env");
    process.exit(1);
  }

  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });

  try {
    await client.connect();
    await client.db().command({ ping: 1 });
    console.log("MongoDB connected successfully");
    console.log("Ping: OK");
  } catch (error) {
    console.log("MongoDB connection FAILED");
    console.log("Error:", error instanceof Error ? error.message : error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

main();
