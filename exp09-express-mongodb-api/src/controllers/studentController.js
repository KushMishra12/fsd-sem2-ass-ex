const mongoose = require('mongoose');
const Student = require('../models/Student');

// POST /students - Add a new student
async function createStudent(req, res, next) {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json({
      message: 'Student created successfully',
      data: student,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A student with this email already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
}

// GET /students - Retrieve all students
async function getAllStudents(req, res, next) {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json({
      count: students.length,
      data: students,
    });
  } catch (err) {
    return next(err);
  }
}

// PUT /students/:id - Update a student by ID
async function updateStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const updated = await Student.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json({
      message: 'Student updated successfully',
      data: updated,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'A student with this email already exists' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
}

// DELETE /students/:id - Delete a student by ID
async function deleteStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }

    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Student not found' });
    }

    return res.status(200).json({
      message: 'Student deleted successfully',
      data: deleted,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
};
