const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskController');
const { body } = require('express-validator');

// Validation for creating a task
const taskValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').optional().isString()
];

// Apply auth middleware to all routes
router.use(authMiddleware);

// Create a new task (requires validation)
router.post('/', taskValidation, createTask);

// Get all tasks
router.get('/', getTasks);

// Update task (partial update allowed, no validation)
router.put('/:id', updateTask);

// Delete task
router.delete('/:id', deleteTask);

module.exports = router;



