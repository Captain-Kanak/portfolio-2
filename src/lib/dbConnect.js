import { MongoClient, ServerApiVersion } from "mongodb";

// set collections name
export const databaseCollections = {
  projectCollections: "projects",
};

// connect to database
export const dbConnect = (collectionsName) => {
  // get MONGODB_URI and DB_NAME from .env file
  const { MONGODB_URI, DB_NAME } = process.env;
  const uri = MONGODB_URI;

  // Create a MongoClient with a MongoClientOptions object to set the Stable API version
  const client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });

  return client.db(DB_NAME).collection(collectionsName);
};
