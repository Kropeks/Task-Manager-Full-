const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// GET /api/tasks - Get all tasks with optional filtering and search
// Query parameters:
// - status: filter by status (pending, in-progress, completed)
// - search: search by keyword in title or description
router.get('/', getTasks);

// GET /api/tasks/:id - Get single task by ID
router.get('/:id', getTaskById);

// POST /api/tasks - Create new task
router.post('/', createTask);

// PUT /api/tasks/:id - Update task
router.put('/:id', updateTask);

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', deleteTask);

module.exports = router;
