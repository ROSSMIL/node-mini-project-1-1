import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {});

let db;

export async function connectDB() {
  try {
    await client.connect();
    db = client.db();
    console.log("[SUCCESS] Successfully connected to MongoDB.");
  } catch (error) {
    console.error("[ERROR] Failed to connect to MongoDB:", error);
    throw error;
  }
}

export function getDB() {
  if (!db) {
    throw new Error("Database connection has not been initialized yet.");
  }
  return db;
}
