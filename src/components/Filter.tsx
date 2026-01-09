import './Filter.css'

interface FilterProps {
  currentFilter: 'all' | 'active' | 'completed'
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void
  todoCount: number
}

function Filter({ currentFilter, onFilterChange, todoCount }: FilterProps) {
  return (
    <div className="filter">
      <div className="filter-buttons">
        <button
          className={currentFilter === 'all' ? 'active' : ''}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          className={currentFilter === 'active' ? 'active' : ''}
          onClick={() => onFilterChange('active')}
        >
          Active
        </button>
        <button
          className={currentFilter === 'completed' ? 'active' : ''}
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </button>
      </div>
      <div className="filter-count">
        {todoCount} {todoCount === 1 ? 'task' : 'tasks'}
      </div>
    </div>
  )
}

export default Filter
