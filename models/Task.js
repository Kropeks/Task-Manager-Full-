const { ObjectId } = require('mongodb');

class Task {
  constructor(title, description, status = 'pending') {
    this.title = title;
    this.description = description;
    this.status = status; // pending, in-progress, completed
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  // Validate task status
  static isValidStatus(status) {
    const validStatuses = ['pending', 'in-progress', 'completed'];
    return validStatuses.includes(status);
  }

  // Validate task data
  static validate(taskData) {
    const errors = [];

    if (!taskData.title || taskData.title.trim() === '') {
      errors.push('Title is required');
    }

    if (!taskData.description || taskData.description.trim() === '') {
      errors.push('Description is required');
    }

    if (taskData.status && !this.isValidStatus(taskData.status)) {
      errors.push('Status must be one of: pending, in-progress, completed');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Create a new task object from request data
  static fromRequestData(data) {
    const task = new Task(
      data.title?.trim(),
      data.description?.trim(),
      data.status || 'pending'
    );
    return task;
  }

  // Convert MongoDB document to plain object
  static fromDocument(doc) {
    return {
      _id: doc._id,
      title: doc.title,
      description: doc.description,
      status: doc.status,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    };
  }

  // Prepare task for update (exclude _id and createdAt)
  toUpdateObject() {
    return {
      title: this.title,
      description: this.description,
      status: this.status,
      updatedAt: new Date()
    };
  }
}

module.exports = Task;
