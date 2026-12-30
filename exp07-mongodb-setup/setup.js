// Experiment 7: Create database "studentDB" with collection "students" using Node.js MongoDB driver
require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

async function setupDatabase() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log(`Connected to MongoDB at ${MONGO_URI}`);

    const db = client.db(DB_NAME);
    const collections = await db.listCollections({ name: COLLECTION_NAME }).toArray();

    if (collections.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection "${COLLECTION_NAME}" in database "${DB_NAME}".`);
    } else {
      console.log(`Collection "${COLLECTION_NAME}" already exists in database "${DB_NAME}".`);
    }

    const allCollections = await db.listCollections().toArray();
    console.log(
      `Collections in "${DB_NAME}":`,
      allCollections.map((c) => c.name)
    );
  } catch (err) {
    console.error('MongoDB setup failed:', err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

setupDatabase();
