import { useState } from 'react';

const SearchAndFilter = ({ onSearch, onFilter, currentStatus, currentSearch }) => {
  const [searchTerm, setSearchTerm] = useState(currentSearch || '');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleStatusFilter = (status) => {
    onFilter(status);
    setIsFilterOpen(false);
  };

  const clearSearch = () => {
    setSearchTerm('');
    onSearch('');
  };

  const statusOptions = [
    { value: '', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' }
  ];

  return (
    <div className="card search-filter-card mb-6 relative" style={{ zIndex: 1 }}>
      <div className="search-filter-container">
        {/* Search Bar */}
        <div className="search-bar-container">
          <form onSubmit={handleSearchSubmit}>
            <div className="search-input-wrapper">
              <div className="search-icon">🔍</div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tasks by title or description..."
                className="form-input search-input"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="clear-search-btn"
                >
                  ✕
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Filter Dropdown */}
        <div className="filter-dropdown-container">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`btn filter-btn ${currentStatus ? 'btn-primary' : 'btn-secondary'}`}
          >
            🎯 {currentStatus 
              ? statusOptions.find(opt => opt.value === currentStatus)?.label || 'Filter'
              : 'Filter by Status'
            }
          </button>

          {isFilterOpen && (
            <div className="filter-dropdown">
              <div className="filter-dropdown-content">
                {statusOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleStatusFilter(option.value)}
                    className={`filter-option ${currentStatus === option.value ? 'active' : ''}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active Filters Display */}
      {(currentSearch || currentStatus) && (
        <div className="active-filters">
          {currentSearch && (
            <div className="filter-tag search-tag">
              <span>🔍 Search: "{currentSearch}"</span>
              <button
                onClick={clearSearch}
                className="filter-tag-close"
              >
                ✕
              </button>
            </div>
          )}
          {currentStatus && (
            <div className="filter-tag status-tag">
              <span>🎯 Status: {statusOptions.find(opt => opt.value === currentStatus)?.label}</span>
              <button
                onClick={() => handleStatusFilter('')}
                className="filter-tag-close"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchAndFilter;
