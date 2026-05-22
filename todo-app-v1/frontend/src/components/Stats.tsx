import type { TodoStats } from '@/types'
import { getCategoryLabel, getPriorityLabel, getCategoryColor, getPriorityColor } from '@/utils'

interface StatsProps {
  stats: TodoStats | null
}

const Stats: React.FC<StatsProps> = ({ stats }) => {
  if (!stats) return null

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-medium text-todo-muted mb-2">Overview</h3>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-primary-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-primary-600">{stats.total}</p>
            <p className="text-xs text-primary-700">Total</p>
          </div>
          <div className="bg-green-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            <p className="text-xs text-green-700">Done</p>
          </div>
          <div className="bg-amber-50 rounded-lg p-3 text-center">
            <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
            <p className="text-xs text-amber-700">Pending</p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-todo-muted mb-2">By Category</h3>
        <div className="space-y-2">
          {Object.entries(stats.by_category).map(([category, count]) => (
            <div key={category} className="flex items-center justify-between">
              <span className={`px-2 py-1 text-xs rounded-md border ${getCategoryColor(category)}`}>
                {getCategoryLabel(category)}
              </span>
              <span className="text-sm font-medium text-todo-text">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-todo-muted mb-2">By Priority</h3>
        <div className="space-y-2">
          {Object.entries(stats.by_priority).map(([priority, count]) => (
            <div key={priority} className="flex items-center justify-between">
              <span className={`px-2 py-1 text-xs rounded-md border ${getPriorityColor(priority)}`}>
                {getPriorityLabel(priority)}
              </span>
              <span className="text-sm font-medium text-todo-text">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Stats
