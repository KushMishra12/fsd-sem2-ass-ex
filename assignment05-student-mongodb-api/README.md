# Assignment 5: Student Records REST API with MongoDB

A persistent Student Record Management REST API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

## Folder Structure

```text
assignment05-student-mongodb-api/
├── config/
│   └── db.js                 # MongoDB connection helper
├── models/
│   └── Student.js            # Mongoose schema & validation
├── controllers/
│   └── studentController.js  # CRUD business logic & error handling
├── routes/
│   └── studentRoutes.js      # /students Express routes
├── .env.example              # Environment variable template
├── .gitignore                # Excludes node_modules and .env
├── package.json
├── README.md
└── server.js                 # Entry point
```

## Setup

```bash
# From the repository root (dependencies already shared)
Copy-Item assignment05-student-mongodb-api/.env.example assignment05-student-mongodb-api/.env
npm run assign5

# Or standalone inside this folder
cd assignment05-student-mongodb-api
npm install
Copy-Item .env.example .env
npm start
```

Update `MONGODB_URI` in `.env` with your local MongoDB or MongoDB Atlas connection string.

## Student Schema

| Field | Type | Rules |
| --- | --- | --- |
| `name` | String | Required |
| `email` | String | Required, Unique |
| `age` | Number | Required, `min: 18` |
| `course` | String | Required |
| `enrollmentDate` | Date | Default `Date.now` |

## API Endpoints

| Method | Route | Operation |
| --- | --- | --- |
| `POST` | `/students` | Add a new student record (`201 Created`) |
| `GET` | `/students` | Get all students (optional `?minAge=20`) |
| `GET` | `/students/:id` | Fetch a student by ID (`400` invalid ObjectId, `404` not found) |
| `PUT` | `/students/:id` | Update a student using `$set` |
| `DELETE` | `/students/:id` | Delete a student record |

## Sample `curl` Commands

```bash
# Add a student
curl -X POST http://localhost:5005/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav@example.com","age":21,"course":"B.Tech CSE"}'

# List students aged 20 or above
curl "http://localhost:5005/students?minAge=20"

# Get student by ID
curl http://localhost:5005/students/<STUDENT_ID>

# Update student age
curl -X PUT http://localhost:5005/students/<STUDENT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":22}'

# Delete student
curl -X DELETE http://localhost:5005/students/<STUDENT_ID>
```
