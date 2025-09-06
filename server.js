require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const PORT = process.env.PORT || 2000
const db_uri = process.env.DATABASE_URI
const footballRouter = require('./routes/footballRouter');

const app = express();
app.use(express.json());

app.use('/api/v1', footballRouter);

mongoose.connect(db_uri)
.then(() => {
  console.log('Connected to the database');
})
.catch((error) => {
  console.error('Database connection error:', error);
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});