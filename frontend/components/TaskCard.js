import { useState } from 'react';

const TaskCard = ({ task, onUpdate, onDelete, onEdit }) => {
  const [isUpdating, setIsUpdating] = useState(false);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return '✅';
      case 'in-progress':
        return '🔄';
      default:
        return '⏳';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed':
        return 'status-badge status-completed';
      case 'in-progress':
        return 'status-badge status-in-progress';
      default:
        return 'status-badge status-pending';
    }
  };

  const handleStatusChange = async (newStatus) => {
    if (isUpdating) return;
    
    setIsUpdating(true);
    try {
      await onUpdate(task._id, { 
        title: task.title,
        description: task.description,
        status: newStatus 
      });
    } catch (error) {
      console.error('Error updating task status:', error);
      alert('Failed to update task status. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="card task-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="status-icon">
            <span style={{fontSize: '1.5em'}}>{getStatusIcon(task.status)}</span>
          </div>
          <h3 className="task-title">
            {task.title}
          </h3>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(task)}
            className="btn btn-secondary btn-sm"
            title="Edit task"
          >
            ✏️ Edit
          </button>
          <button
            onClick={async () => {
              if (confirm('Are you sure you want to delete this task?')) {
                try {
                  await onDelete(task._id);
                } catch (error) {
                  console.error('Error deleting task:', error);
                  alert('Failed to delete task. Please try again.');
                }
              }
            }}
            className="btn btn-danger btn-sm"
            title="Delete task"
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      <p className="task-description">
        {task.description}
      </p>

      <div className="task-footer">
        <div className="flex items-center space-x-2">
          <span className="task-date">
            📅 {formatDate(task.createdAt)}
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <span className={getStatusClass(task.status)}>
            {task.status.replace('-', ' ')}
          </span>
          
          {task.status !== 'completed' && (
            <select
              value={task.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={isUpdating}
              className="form-select status-select"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
