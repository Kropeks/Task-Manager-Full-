const { ObjectId } = require('mongodb');
const { getDB } = require('../config/database');
const Task = require('../models/Task');

const COLLECTION_NAME = 'tasks';

// Get all tasks with optional filtering and search
const getTasks = async (req, res) => {
  try {
    const db = getDB();
    const { status, search } = req.query;
    
    // Build query object
    let query = {};
    
    // Filter by status if provided
    if (status && Task.isValidStatus(status)) {
      query.status = status;
    }
    
    // Search by keyword in title or description
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const tasks = await db.collection(COLLECTION_NAME)
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();
    
    res.json({
      success: true,
      count: tasks.length,
      data: tasks.map(task => Task.fromDocument(task))
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching tasks',
      error: error.message
    });
  }
};

// Get single task by ID
const getTaskById = async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      });
    }
    
    const task = await db.collection(COLLECTION_NAME)
      .findOne({ _id: new ObjectId(id) });
    
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.json({
      success: true,
      data: Task.fromDocument(task)
    });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching task',
      error: error.message
    });
  }
};

// Create new task
const createTask = async (req, res) => {
  try {
    const db = getDB();
    
    // Validate request data
    const validation = Task.validate(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }
    
    // Create new task
    const newTask = Task.fromRequestData(req.body);
    
    const result = await db.collection(COLLECTION_NAME).insertOne(newTask);
    
    // Fetch the created task
    const createdTask = await db.collection(COLLECTION_NAME)
      .findOne({ _id: result.insertedId });
    
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: Task.fromDocument(createdTask)
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating task',
      error: error.message
    });
  }
};

// Update task
const updateTask = async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      });
    }
    
    // Validate request data
    const validation = Task.validate(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }
    
    // Create update object
    const taskUpdate = Task.fromRequestData(req.body);
    const updateData = taskUpdate.toUpdateObject();
    
    const result = await db.collection(COLLECTION_NAME)
      .findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: updateData },
        { returnDocument: 'after' }
      );
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Task updated successfully',
      data: Task.fromDocument(result)
    });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message
    });
  }
};

// Delete task
const deleteTask = async (req, res) => {
  try {
    const db = getDB();
    const { id } = req.params;
    
    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      });
    }
    
    const result = await db.collection(COLLECTION_NAME)
      .findOneAndDelete({ _id: new ObjectId(id) });
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Task deleted successfully',
      data: Task.fromDocument(result)
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message
    });
  }
};

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
