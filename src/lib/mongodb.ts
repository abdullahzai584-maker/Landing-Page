import "server-only";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

let client: MongoClient | null = null;

export async function getClient(): Promise<MongoClient | null> {
  if (!uri) return null;
  if (!client) {
    client = new MongoClient(uri);
  }
  await client.connect();
  return client;
}

export async function closeClient(): Promise<void> {
  if (client) await client.close();
}
