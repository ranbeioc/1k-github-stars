import { createClient } from "@clickhouse/client";
import { MongoClient, ServerApiVersion } from "mongodb";

const clickhouseUrlString = process.env.CLICKHOUSE_URL!;
if (!clickhouseUrlString) {
  throw new Error("CLICKHOUSE_URL environment variable is not set.");
}
const parsedUrl = new URL(clickhouseUrlString);

export const db = createClient({
  url: parsedUrl.toString(), // Use the full URL
  username: parsedUrl.username || undefined, // Provide undefined if empty
  password: parsedUrl.password || undefined, // Provide undefined if empty
  // If the client library supports it and your URL contains the database name as the pathname:
  // database: parsedUrl.pathname ? parsedUrl.pathname.substring(1) : undefined,
});

export async function getDDL() {
  const result = await db.query({
    query: "show create table repos_new",
    format: "JSONEachRow",
  });

  const data = await result.json();
  console.log("🚀 ~ getDDL ~ data:", data);

  // @ts-ignore
  return data[0].statement;
}

const uri = process.env.MONGODB_URL!;
export const mongoClient = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: false,
    deprecationErrors: true,
  },
});
