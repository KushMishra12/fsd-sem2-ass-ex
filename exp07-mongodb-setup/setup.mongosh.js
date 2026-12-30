// Experiment 7: MongoDB shell script to create studentDB database and students collection
// Run with: mongosh < exp07-mongodb-setup/setup.mongosh.js

const studentDB = db.getSiblingDB('studentDB');

const existing = studentDB.getCollectionNames();
if (!existing.includes('students')) {
  studentDB.createCollection('students');
  print('Created collection "students" in database "studentDB".');
} else {
  print('Collection "students" already exists in database "studentDB".');
}

print('Collections in studentDB:', studentDB.getCollectionNames());
