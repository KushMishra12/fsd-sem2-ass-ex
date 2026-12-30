const mongoose = require('mongoose');
const Student = require('../models/Student');

// POST /students - Add a new student record (201 Created)
async function createStudent(req, res, next) {
  try {
    const { name, email, age, course, enrollmentDate } = req.body;
    const student = await Student.create({ name, email, age, course, enrollmentDate });
    return res.status(201).json({
      message: 'Student record created successfully',
      data: student,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        error: 'Duplicate email: a student with this email already exists',
      });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
}

// GET /students - Get all students (optional query: ?minAge=20)
async function getAllStudents(req, res, next) {
  try {
    const filter = {};
    if (req.query.minAge !== undefined) {
      const minAge = Number(req.query.minAge);
      if (Number.isNaN(minAge) || minAge < 0) {
        return res.status(400).json({ error: 'Query parameter "minAge" must be a valid number' });
      }
      filter.age = { $gte: minAge };
    }

    const students = await Student.find(filter).sort({ enrollmentDate: -1 });
    return res.status(200).json({
      count: students.length,
      data: students,
    });
  } catch (err) {
    return next(err);
  }
}

// GET /students/:id - Fetch a student by ID (404 if not found)
async function getStudentById(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid MongoDB ObjectId format' });
    }

    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: `Student with ID ${id} not found` });
    }

    return res.status(200).json({ data: student });
  } catch (err) {
    return next(err);
  }
}

// PUT /students/:id - Update a student's age or details using $set
async function updateStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid MongoDB ObjectId format' });
    }

    const allowedFields = ['name', 'email', 'age', 'course', 'enrollmentDate'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'Provide at least one valid field to update' });
    }

    const updated = await Student.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ error: `Student with ID ${id} not found` });
    }

    return res.status(200).json({
      message: 'Student record updated successfully',
      data: updated,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        error: 'Duplicate email: another student already uses this email',
      });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    return next(err);
  }
}

// DELETE /students/:id - Delete a student from the database
async function deleteStudent(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Invalid MongoDB ObjectId format' });
    }

    const deleted = await Student.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: `Student with ID ${id} not found` });
    }

    return res.status(200).json({
      message: 'Student record deleted successfully',
      data: deleted,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
