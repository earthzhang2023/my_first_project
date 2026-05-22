import type { TodoFilters } from '@/types'
import { getCategoryLabel, getPriorityLabel } from '@/utils'

interface FiltersProps {
  filters: TodoFilters
  onFilterChange: (filters: TodoFilters) => void
}

const Filters: React.FC<FiltersProps> = ({ filters, onFilterChange }) => {
  const categories = ['all', 'work', 'life', 'study']
  const priorities = ['all', 'high', 'medium', 'low']
  const statuses = ['all', 'completed', 'pending']

  const updateFilter = (key: keyof TodoFilters, value: string) => {
    onFilterChange({ ...filters, [key]: value })
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-todo-muted mb-2">Search</label>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          className="input-field"
          placeholder="Search todos..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-todo-muted mb-2">Category</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => updateFilter('category', cat)}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors duration-200 ${
                filters.category === cat
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white text-todo-muted border-todo-border hover:border-primary-300'
              }`}
            >
              {cat === 'all' ? 'All' : getCategoryLabel(cat)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-todo-muted mb-2">Priority</label>
        <div className="flex flex-wrap gap-2">
          {priorities.map((pri) => (
            <button
              key={pri}
              onClick={() => updateFilter('priority', pri)}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors duration-200 ${
                filters.priority === pri
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white text-todo-muted border-todo-border hover:border-primary-300'
              }`}
            >
              {pri === 'all' ? 'All' : getPriorityLabel(pri)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-todo-muted mb-2">Status</label>
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => updateFilter('status', status)}
              className={`px-3 py-1.5 text-sm rounded-lg border transition-colors duration-200 ${
                filters.status === status
                  ? 'bg-primary-600 text-white border-primary-600'
                  : 'bg-white text-todo-muted border-todo-border hover:border-primary-300'
              }`}
            >
              {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Filters
