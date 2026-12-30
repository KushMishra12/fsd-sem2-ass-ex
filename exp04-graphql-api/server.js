// Experiment 4: Basic GraphQL API using express-graphql
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const PORT = process.env.PORT || 4000;

// In-memory sample data
const students = [
  { id: '1', name: 'Aarav Sharma', age: 21, course: 'B.Tech CSE' },
  { id: '2', name: 'Priya Patel', age: 20, course: 'BCA' },
  { id: '3', name: 'Rohan Verma', age: 22, course: 'MCA' },
];

// GraphQL Schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    hello: String
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, course: String!): Student!
  }
`);

// Resolver functions
const rootValue = {
  hello: () => 'Hello from GraphQL API using express-graphql!',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
  addStudent: ({ name, age, course }) => {
    const newStudent = {
      id: String(students.length + 1),
      name,
      age,
      course,
    };
    students.push(newStudent);
    return newStudent;
  },
};

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true,
  })
);

app.get('/', (req, res) => {
  res.json({
    message: 'Experiment 4: GraphQL API is running',
    endpoint: '/graphql',
    tip: 'Open /graphql in a browser for the interactive GraphiQL playground.',
  });
});

app.listen(PORT, () => {
  console.log(`Experiment 4 GraphQL server running at http://localhost:${PORT}/graphql`);
});
