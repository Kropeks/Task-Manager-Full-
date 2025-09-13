//Import
import { useState, useEffect } from 'react';

const TaskForm = ({ task, onSubmit, onCancel, isOpen }) => {
  console.log('TaskForm rendered with isOpen:', isOpen);
//Handle useState
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
//Handle useEffect
  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'pending'
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'pending'
      });
    }
    setErrors({});
  }, [task, isOpen]);

//Handle validateForm
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
 
  //Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setFormData({ title: '', description: '', status: 'pending' });
      setErrors({});
    } catch (error) {
      console.error('Error submitting form:', error);
      setErrors({ submit: 'Failed to save task. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  //Handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  //Handle render
  console.log('Rendering TaskForm with isOpen:', isOpen);
  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black bg-opacity-50"
      style={{
        display: isOpen ? 'flex' : 'none',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999
      }}
      onClick={onCancel}
    >
      <div 
        className="bg-white rounded-lg shadow-xl relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          zIndex: 10000,
          maxHeight: '90vh',
          width: '90%',
          maxWidth: '600px',
          overflowY: 'auto',
          margin: '2rem auto'
        }}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-900">
            {task ? '✏️ Edit Task' : '✨ Create New Task'}
          </h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-500 focus:outline-none"
            aria-label="Close"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit}>
            {errors.submit && (
              <div className="mb-4 p-4" style={{backgroundColor: '#fef2f2', border: '1px solid #fca5a5', color: '#b91c1c', borderRadius: '0.5rem'}}>
                {errors.submit}
              </div>
            )}

            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter task title"
                style={errors.title ? {borderColor: '#ef4444'} : {}}
              />
              {errors.title && (
                <p style={{marginTop: '0.25rem', fontSize: '0.875rem', color: '#ef4444'}}>{errors.title}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="form-textarea"
                placeholder="Enter task description"
                style={errors.description ? {borderColor: '#ef4444'} : {}}
              />
              {errors.description && (
                <p style={{marginTop: '0.25rem', fontSize: '0.875rem', color: '#ef4444'}}>{errors.description}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="status" className="form-label">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="flex items-center justify-end space-x-3" style={{marginTop: '1.5rem'}}>
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={isSubmitting ? {opacity: 0.5, cursor: 'not-allowed'} : {}}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner animate-spin" style={{marginRight: '0.5rem'}}></span>
                    Saving...
                  </>
                ) : (
                  <>
                    {task ? '💾 Update Task' : '➕ Create Task'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TaskForm;
