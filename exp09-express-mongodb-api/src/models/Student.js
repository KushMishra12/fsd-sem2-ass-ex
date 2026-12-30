const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, 'Student age is required'],
      min: [1, 'Age must be at least 1'],
      max: [120, 'Age must be realistic'],
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true,
    },
    rollNumber: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    collection: 'students',
  }
);

module.exports = mongoose.model('Student', studentSchema);
