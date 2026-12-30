# Experiment 7: Install MongoDB & Create `studentDB.students`

## Option A: Local MongoDB Community Server
1. Install MongoDB Community Server and ensure the MongoDB service is running on `mongodb://127.0.0.1:27017`.
2. Run either the **mongosh script** or the **Node.js script**:

```bash
# Using mongosh
mongosh < exp07-mongodb-setup/setup.mongosh.js

# Or using Node.js (from repo root)
npm run exp7
```

## Option B: MongoDB Atlas
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Whitelist your IP and create a database user.
3. Set `MONGODB_URI` in a root `.env` file (never commit `.env`):
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/studentDB
   ```
4. Run `npm run exp7`.
