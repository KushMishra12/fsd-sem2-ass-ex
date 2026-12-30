# FSD Semester 2 — Assignments & Experiments (`fsd-sem2-ass-ex`)

A clean, runnable collection of all **10 Full Stack Development (Semester 2)** lab experiments and **5 Assignments** covering Node.js core modules, HTTP servers, GraphQL, Express.js, frontend-backend integration, MongoDB, Mongoose REST APIs, and Git/GitHub best practices.

---

## Folder Structure

```text
fsd-sem2-ass-ex/
├── assignment01-product-rest-api/       # Assignment 1: Product Management REST API
│   └── server.js
├── assignment02-library-management-system/ # Assignment 2: Full-stack Library Manager
│   ├── server.js
│   └── public/ (index.html, styles.css, app.js)
├── assignment03-static-header-server/   # Assignment 3: Static File & Custom Header Server
│   ├── server.js
│   └── about.html
├── assignment04-railway-graphql-api/    # Assignment 4: Railway Ticket Booking GraphQL API
│   └── server.js
├── assignment05-student-mongodb-api/    # Assignment 5: Student Records REST API (MongoDB)
│   ├── config/db.js
│   ├── models/Student.js
│   ├── controllers/studentController.js
│   ├── routes/studentRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── README.md
│   └── server.js
├── exp01-events-and-event-loop/
│   ├── 1-custom-emitter.js       # Custom EventEmitter ("greet" & "exit")
│   ├── 2-dom-like-events.js      # DOM-like event simulation in Node.js
│   └── 3-event-loop.js           # setTimeout, setImmediate, process.nextTick
├── exp02-fs-crud/
│   └── fs-crud.js                # File CRUD operations using fs.promises
├── exp03-http-server/
│   └── server.js                 # Basic HTTP server with custom headers & status
├── exp04-graphql-api/
│   └── server.js                 # GraphQL API using express-graphql
├── exp05-node-crud-routes/
│   └── server.js                 # Pure Node.js GET, POST, PUT, DELETE routes
├── exp06-express-html-fs/
│   ├── server.js                 # Express server serving HTML files via fs
│   └── views/
│       ├── home.html
│       ├── about.html
│       └── contact.html
├── exp07-mongodb-setup/
│   ├── README.md                 # Local MongoDB & Atlas setup guide
│   ├── setup.js                  # Create studentDB.students via Node.js driver
│   └── setup.mongosh.js          # Create studentDB.students via mongosh
├── exp08-mongodb-crud/
│   ├── crud.js                   # Insert 5, find age>20, $set update, delete 1
│   └── crud.mongosh.js           # Same operations in mongosh
├── exp09-express-mongodb-api/
│   ├── .env.example
│   ├── server.js                 # Entry point
│   └── src/
│       ├── app.js                # Express app & middleware
│       ├── config/db.js          # Mongoose database connection
│       ├── controllers/studentController.js
│       ├── models/Student.js
│       └── routes/studentRoutes.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18+ (verified on v24)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (for Experiments 7–9) or a MongoDB Atlas cluster URI
- [Git](https://git-scm.com/)

---

## Setup

```bash
npm install
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
```

Update `.env` if you are using MongoDB Atlas or a custom port:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
```

---

## List of Experiments & How to Run

| Exp | Topic | Command | Port / Output |
| --- | ----- | ------- | ------------- |
| 1.1 | Custom EventEmitter (`greet` / `exit`) | `npm run exp1:emitter` | Console |
| 1.2 | DOM-like event handling in Node.js | `npm run exp1:dom` | Console |
| 1.3 | Event Loop visualization (`setTimeout`, `setImmediate`, `process.nextTick`) | `npm run exp1:loop` | Console |
| 2 | File CRUD operations using `fs` module | `npm run exp2` | Console |
| 3 | Basic HTTP server (`Hello World` + headers + status code) | `npm run exp3` | `http://localhost:3000` |
| 4 | Basic GraphQL API (`express-graphql`) | `npm run exp4` | `http://localhost:4000/graphql` |
| 5 | GET, POST, PUT, DELETE routes in core Node.js | `npm run exp5` | `http://localhost:3005` |
| 6 | Express.js server serving HTML files via `fs` (`/`, `/about`, `/contact`) | `npm run exp6` | `http://localhost:3006` |
| 7 | Create MongoDB `studentDB` database & `students` collection | `npm run exp7` | Console |
| 8 | MongoDB CRUD: insert 5, find `age > 20`, update with `$set`, delete 1 | `npm run exp8` | Console |
| 9 | Express + MongoDB Student REST API | `npm run exp9` | `http://localhost:5000` |
| 10 | Clean project structure, `.gitignore`, `README.md`, pushed to GitHub | This repository | — |

---

## Experiment 4 — GraphQL Example Queries

Open `http://localhost:4000/graphql` (GraphiQL playground):

```graphql
query {
  hello
  students {
    id
    name
    age
    course
  }
}

mutation {
  addStudent(name: "Neha Singh", age: 21, course: "B.Tech CSE") {
    id
    name
  }
}
```

---

## Experiment 9 — Student REST API Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Retrieve all students |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

### Sample `curl` Commands

```bash
# Create a student
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","age":21,"course":"B.Tech CSE","email":"aarav@example.com"}'

# Get all students
curl http://localhost:5000/students

# Update a student by ID
curl -X PUT http://localhost:5000/students/<STUDENT_ID> \
  -H "Content-Type: application/json" \
  -d '{"age":22}'

# Delete a student by ID
curl -X DELETE http://localhost:5000/students/<STUDENT_ID>
```

---

## List of Assignments & How to Run

| Assignment | Topic | Command | Port |
| ---------- | ----- | ------- | ---- |
| **1** | Product Management REST API (`GET`, `POST`, `PUT`, `DELETE`, filter by category) | `npm run assign1` | `http://localhost:5001` |
| **2** | Library Management System (HTML/CSS/JS frontend + Express CRUD backend) | `npm run assign2` | `http://localhost:5002` |
| **3** | Static File & Custom Header Server (`/` text, `/about` HTML, `/info` JSON, `/*` 404) | `npm run assign3` | `http://localhost:3000` |
| **4** | Railway Ticket Booking GraphQL API (nested types, `SeatClass` enum, PNR booking/cancel) | `npm run assign4` | `http://localhost:5004/graphql` |
| **5** | Student Records REST API with MongoDB/Mongoose (`?minAge`, `$set`, ObjectId & duplicate email validation) | `npm run assign5` | `http://localhost:5005` |

### Assignment 4 — Sample GraphQL Queries & Mutations

Open `http://localhost:5004/graphql`:

```graphql
# Search trains by route
query {
  searchTrains(source: "Mumbai", destination: "Delhi") {
    id
    trainNumber
    name
    availableSeats
  }
}

# Book a ticket (decrements availableSeats)
mutation {
  bookTicket(input: { trainId: "1", passengerId: "2", seatClass: AC_2 }) {
    pnr
    status
    seatClass
    train { name availableSeats }
    passenger { name }
  }
}

# Fetch booking by PNR with nested details
query {
  bookingByPNR(pnr: "PNR100001") {
    pnr
    status
    seatClass
    train { trainNumber name source destination }
    passenger { name age }
  }
}

# Cancel a ticket (restores availableSeats)
mutation {
  cancelTicket(pnr: "PNR100001") {
    pnr
    status
    train { name availableSeats }
  }
}
```

See [assignment05-student-mongodb-api/README.md](assignment05-student-mongodb-api/README.md) for Assignment 5 setup and `curl` examples.

---

## Author

Kush Mishra
