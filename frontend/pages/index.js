import { useState, useEffect } from 'react';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import SearchAndFilter from '../components/SearchAndFilter';
import { taskAPI } from '../lib/api';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Fetch tasks from API
  const fetchTasks = async (search = '', status = '') => {
    try {
      setError(null);
      const params = {};
      if (search) params.search = search;
      if (status) params.status = status;
      
      const response = await taskAPI.getTasks(params);
      setTasks(response.data || []);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to fetch tasks. Please check if the server is running.');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchTasks();
  }, []);

  // Refresh tasks
  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchTasks(searchTerm, statusFilter);
  };

  // Handle search
  const handleSearch = (term) => {
    setSearchTerm(term);
    setLoading(true);
    fetchTasks(term, statusFilter);
  };

  // Handle filter
  const handleFilter = (status) => {
    setStatusFilter(status);
    setLoading(true);
    fetchTasks(searchTerm, status);
  };

  // Create new task
  const handleCreateTask = async (taskData) => {
    try {
      await taskAPI.createTask(taskData);
      setIsFormOpen(false);
      fetchTasks(searchTerm, statusFilter);
    } catch (err) {
      console.error('Error creating task:', err);
      throw new Error('Failed to create task');
    }
  };

  // Update task
  const handleUpdateTask = async (id, taskData) => {
    try {
      await taskAPI.updateTask(id, taskData);
      fetchTasks(searchTerm, statusFilter);
    } catch (err) {
      console.error('Error updating task:', err);
      throw new Error('Failed to update task');
    }
  };

  // Edit task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  // Submit edit
  const handleEditSubmit = async (taskData) => {
    try {
      await taskAPI.updateTask(editingTask._id, taskData);
      setIsFormOpen(false);
      setEditingTask(null);
      fetchTasks(searchTerm, statusFilter);
    } catch (err) {
      console.error('Error updating task:', err);
      throw new Error('Failed to update task');
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      await taskAPI.deleteTask(id);
      fetchTasks(searchTerm, statusFilter);
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Failed to delete task: ' + (err.response?.data?.message || err.message));
    }
  };

  // Cancel form
  const handleCancelForm = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  // Get task statistics
  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'completed').length;
    const inProgress = tasks.filter(task => task.status === 'in-progress').length;
    const pending = tasks.filter(task => task.status === 'pending').length;
    
    return { total, completed, inProgress, pending };
  };

  const stats = getTaskStats();

  if (loading && !isRefreshing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="spinner animate-spin"></div>
          <p className="text-gray-600 mt-4">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-8">
        {/* Header */}
        <div className="page-header">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="page-title">✨ Task Manager</h1>
              <p className="page-subtitle">Organize and track your tasks efficiently with style</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="btn btn-secondary"
                title="Refresh tasks"
              >
                {isRefreshing ? '🔄 Refreshing...' : '🔄 Refresh'}
              </button>
              <button
                onClick={() => setIsFormOpen(true)}
                className="btn btn-primary"
              >
                ✨ New Task
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stats-card">
              <p className="stats-number">{stats.total}</p>
              <p className="stats-label">📊 Total</p>
            </div>
            <div className="stats-card">
              <p className="stats-number">{stats.pending}</p>
              <p className="stats-label">⏳ Pending</p>
            </div>
            <div className="stats-card">
              <p className="stats-number">{stats.inProgress}</p>
              <p className="stats-label">🔄 In Progress</p>
            </div>
            <div className="stats-card">
              <p className="stats-number">{stats.completed}</p>
              <p className="stats-label">✅ Completed</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <SearchAndFilter
          onSearch={handleSearch}
          onFilter={handleFilter}
          currentStatus={statusFilter}
          currentSearch={searchTerm}
        />

        {/* Error Message */}
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* Tasks Grid */}
        {tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              {searchTerm || statusFilter ? '🔍' : '📝'}
            </div>
            <h3 className="empty-state-title">
              {searchTerm || statusFilter ? 'No tasks found' : 'Ready to get organized?'}
            </h3>
            <p className="empty-state-description">
              {searchTerm || statusFilter 
                ? 'Try adjusting your search or filter criteria to find what you\'re looking for'
                : 'Create your first task and start managing your productivity like a pro'
              }
            </p>
            {!searchTerm && !statusFilter && (
              <button
                onClick={() => setIsFormOpen(true)}
                className="btn btn-primary"
              >
                🚀 Create Your First Task
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onUpdate={handleUpdateTask}
                onDelete={handleDeleteTask}
                onEdit={handleEditTask}
              />
            ))}
          </div>
        )}

        {/* Task Form Modal */}
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleEditSubmit : handleCreateTask}
          onCancel={handleCancelForm}
          isOpen={isFormOpen}
        />
      </div>
    </div>
  );
}
