import { MongoClient, type MongoClientOptions } from "mongodb";

const uri = process.env.MONGODB_URI;

const options: MongoClientOptions = {};

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function createClientPromise(): Promise<MongoClient> {
  if (!uri) {
    throw new Error("Missing environment variable: MONGODB_URI");
  }

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }

    return global._mongoClientPromise;
  }

  const client = new MongoClient(uri, options);
  return client.connect();
}

const clientPromise = uri ? createClientPromise() : null;

export default clientPromise as Promise<MongoClient>;

export async function getMongoClient(): Promise<MongoClient> {
  if (!clientPromise) {
    throw new Error("Missing environment variable: MONGODB_URI");
  }

  try {
    return await clientPromise;
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw new Error("Unable to connect to MongoDB");
  }
}
