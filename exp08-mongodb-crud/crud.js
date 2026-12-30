// Experiment 8: MongoDB CRUD operations on studentDB.students using Node.js driver
// - Insert 5 student records
// - Find all students older than 20
// - Update a student's age using $set
// - Delete one student
require('dotenv').config();
const { MongoClient } = require('mongodb');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = 'studentDB';
const COLLECTION_NAME = 'students';

async function runCrud() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log(`Connected to MongoDB at ${MONGO_URI}\n`);

    const collection = client.db(DB_NAME).collection(COLLECTION_NAME);

    // Optional clean slate for reproducible demo runs
    await collection.deleteMany({});

    // 1. Insert 5 student records
    const sampleStudents = [
      { name: 'Aarav Sharma', age: 19, course: 'B.Tech CSE', email: 'aarav@example.com' },
      { name: 'Priya Patel', age: 22, course: 'MCA', email: 'priya@example.com' },
      { name: 'Rohan Verma', age: 21, course: 'B.Tech IT', email: 'rohan@example.com' },
      { name: 'Sneha Iyer', age: 20, course: 'BCA', email: 'sneha@example.com' },
      { name: 'Kabir Mehta', age: 23, course: 'M.Tech AI', email: 'kabir@example.com' },
    ];
    const insertResult = await collection.insertMany(sampleStudents);
    console.log(`[INSERT] Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await collection.find({ age: { $gt: 20 } }).toArray();
    console.log('\n[FIND] Students older than 20:');
    console.table(olderThan20.map(({ name, age, course }) => ({ name, age, course })));

    // 3. Update a student's age using $set
    const updateResult = await collection.updateOne(
      { name: 'Sneha Iyer' },
      { $set: { age: 21 } }
    );
    const updatedStudent = await collection.findOne({ name: 'Sneha Iyer' });
    console.log(
      `\n[UPDATE] Matched: ${updateResult.matchedCount}, Modified: ${updateResult.modifiedCount}`
    );
    console.log('Updated record:', { name: updatedStudent.name, age: updatedStudent.age });

    // 4. Delete one student
    const deleteResult = await collection.deleteOne({ name: 'Aarav Sharma' });
    console.log(`\n[DELETE] Deleted ${deleteResult.deletedCount} record (Aarav Sharma).`);

    // Final state
    const remaining = await collection.find().toArray();
    console.log(`\n[FINAL] Remaining students (${remaining.length}):`);
    console.table(remaining.map(({ name, age, course }) => ({ name, age, course })));
  } catch (err) {
    console.error('Experiment 8 failed:', err.message);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

runCrud();
