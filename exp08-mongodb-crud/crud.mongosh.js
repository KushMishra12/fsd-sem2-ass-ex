// Experiment 8: MongoDB CRUD operations on studentDB.students (mongosh script)
// Run with: mongosh < exp08-mongodb-crud/crud.mongosh.js

const studentDB = db.getSiblingDB('studentDB');
const students = studentDB.getCollection('students');

// Clear previous sample records for a clean repeatable run
students.deleteMany({});

// 1. Insert 5 student records
const insertResult = students.insertMany([
  { name: 'Aarav Sharma', age: 19, course: 'B.Tech CSE', email: 'aarav@example.com' },
  { name: 'Priya Patel', age: 22, course: 'MCA', email: 'priya@example.com' },
  { name: 'Rohan Verma', age: 21, course: 'B.Tech IT', email: 'rohan@example.com' },
  { name: 'Sneha Iyer', age: 20, course: 'BCA', email: 'sneha@example.com' },
  { name: 'Kabir Mehta', age: 23, course: 'M.Tech AI', email: 'kabir@example.com' },
]);
print('1. Inserted 5 students:', insertResult.insertedIds);

// 2. Find all students older than 20
print('\n2. Students older than 20:');
printjson(students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
const updateResult = students.updateOne(
  { name: 'Sneha Iyer' },
  { $set: { age: 21 } }
);
print('\n3. Updated Sneha Iyer age to 21:', updateResult.modifiedCount, 'document(s) modified');
printjson(students.findOne({ name: 'Sneha Iyer' }));

// 4. Delete one student
const deleteResult = students.deleteOne({ name: 'Aarav Sharma' });
print('\n4. Deleted Aarav Sharma:', deleteResult.deletedCount, 'document(s) deleted');

print('\nRemaining students in studentDB.students:');
printjson(students.find().toArray());
