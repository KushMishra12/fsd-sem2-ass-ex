// Assignment 4: Railway Ticket Booking GraphQL API (Express + express-graphql)
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLEnumType,
  GraphQLList,
  GraphQLNonNull,
  GraphQLID,
  GraphQLString,
  GraphQLInt,
  GraphQLError,
} = require('graphql');

const PORT = process.env.PORT || 5004;

// In-memory data stores
const trains = [
  {
    id: '1',
    trainNumber: '12951',
    name: 'Mumbai Rajdhani Express',
    source: 'Mumbai',
    destination: 'Delhi',
    availableSeats: 2,
  },
  {
    id: '2',
    trainNumber: '12002',
    name: 'Bhopal Shatabdi Express',
    source: 'Delhi',
    destination: 'Bhopal',
    availableSeats: 5,
  },
  {
    id: '3',
    trainNumber: '12259',
    name: 'Sealdah Duronto Express',
    source: 'Kolkata',
    destination: 'Delhi',
    availableSeats: 1,
  },
  {
    id: '4',
    trainNumber: '12627',
    name: 'Karnataka Express',
    source: 'Bengaluru',
    destination: 'Delhi',
    availableSeats: 0,
  },
];

const passengers = [
  { id: '1', name: 'Aarav Sharma', age: 24 },
  { id: '2', name: 'Priya Patel', age: 22 },
];

const bookings = [
  {
    pnr: 'PNR100001',
    trainId: '1',
    passengerId: '1',
    seatClass: 'AC_3',
    status: 'CONFIRMED',
  },
];

let pnrCounter = 100002;
let passengerCounter = 3;

function generatePNR() {
  return `PNR${pnrCounter++}`;
}

// Enum: SeatClass
const SeatClassEnum = new GraphQLEnumType({
  name: 'SeatClass',
  description: 'Available railway seat classes',
  values: {
    SLEEPER: { value: 'SLEEPER' },
    AC_3: { value: 'AC_3' },
    AC_2: { value: 'AC_2' },
  },
});

// Object Types with nested resolvers
const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) },
  }),
});

const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: () => ({
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    train: {
      type: new GraphQLNonNull(TrainType),
      resolve: (booking) => trains.find((t) => t.id === booking.trainId),
    },
    passenger: {
      type: new GraphQLNonNull(PassengerType),
      resolve: (booking) => passengers.find((p) => p.id === booking.passengerId),
    },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(GraphQLString) },
  }),
});

const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(BookingType))),
      resolve: (passenger) => bookings.filter((b) => b.passengerId === passenger.id),
    },
  }),
});

// Input Type: BookingInput
const BookingInputType = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
  },
});

// Root Query
const RootQueryType = new GraphQLObjectType({
  name: 'Query',
  fields: {
    trains: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
      resolve: () => trains,
    },
    passengers: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PassengerType))),
      resolve: () => passengers,
    },
    searchTrains: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
      args: {
        source: { type: new GraphQLNonNull(GraphQLString) },
        destination: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_parent, { source, destination }) => {
        const src = source.trim().toLowerCase();
        const dest = destination.trim().toLowerCase();
        return trains.filter(
          (t) => t.source.toLowerCase() === src && t.destination.toLowerCase() === dest
        );
      },
    },
    bookingByPNR: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_parent, { pnr }) => {
        const booking = bookings.find((b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase());
        if (!booking) {
          throw new GraphQLError(`Booking with PNR "${pnr}" not found`);
        }
        return booking;
      },
    },
  },
});

// Root Mutation
const RootMutationType = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    addPassenger: {
      type: new GraphQLNonNull(PassengerType),
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        age: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: (_parent, { name, age }) => {
        if (age <= 0) {
          throw new GraphQLError('Passenger age must be greater than 0');
        }
        const passenger = { id: String(passengerCounter++), name: name.trim(), age };
        passengers.push(passenger);
        return passenger;
      },
    },
    bookTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        input: { type: new GraphQLNonNull(BookingInputType) },
      },
      resolve: (_parent, { input }) => {
        const { trainId, passengerId, seatClass } = input;
        const train = trains.find((t) => t.id === trainId);
        if (!train) {
          throw new GraphQLError(`Train with ID "${trainId}" not found`);
        }

        const passenger = passengers.find((p) => p.id === passengerId);
        if (!passenger) {
          throw new GraphQLError(`Passenger with ID "${passengerId}" not found`);
        }

        if (train.availableSeats <= 0) {
          throw new GraphQLError(
            `No seats available on ${train.name} (${train.trainNumber}). Booking rejected.`
          );
        }

        train.availableSeats -= 1;

        const newBooking = {
          pnr: generatePNR(),
          trainId: train.id,
          passengerId: passenger.id,
          seatClass,
          status: 'CONFIRMED',
        };
        bookings.push(newBooking);
        return newBooking;
      },
    },
    cancelTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_parent, { pnr }) => {
        const booking = bookings.find((b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase());
        if (!booking) {
          throw new GraphQLError(`Booking with PNR "${pnr}" not found`);
        }

        if (booking.status === 'CANCELLED') {
          throw new GraphQLError(`Booking "${booking.pnr}" is already cancelled`);
        }

        booking.status = 'CANCELLED';
        const train = trains.find((t) => t.id === booking.trainId);
        if (train) {
          train.availableSeats += 1;
        }
        return booking;
      },
    },
  },
});

const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: RootMutationType,
});

const app = express();

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    graphiql: true,
    customFormatErrorFn: (err) => ({
      message: err.message,
      locations: err.locations,
      path: err.path,
    }),
  })
);

app.get('/', (req, res) => {
  res.json({
    message: 'Assignment 4: Railway Ticket Booking GraphQL API',
    endpoint: '/graphql',
    tip: 'Open /graphql in a browser to use GraphiQL.',
  });
});

app.listen(PORT, () => {
  console.log(`Assignment 4 Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});
