import type { Todo } from '@/types'
import { formatDate, getPriorityColor, getCategoryColor, isOverdue, getPriorityLabel, getCategoryLabel } from '@/utils'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number) => void
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const overdue = isOverdue(todo.due_date, todo.completed === 1)

  return (
    <div
      className={`card transition-all duration-200 hover:shadow-md ${
        todo.completed === 1 ? 'opacity-70' : ''
      } ${overdue ? 'border-l-4 border-l-red-500' : ''}`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed === 1}
          onChange={() => onToggle(todo.id)}
          className="mt-1 w-5 h-5 rounded border-todo-border text-primary-600 focus:ring-primary-500 cursor-pointer"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-medium text-todo-text ${
                todo.completed === 1 ? 'line-through text-todo-muted' : ''
              }`}
            >
              {todo.title}
            </h3>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => onEdit(todo.id)}
                className="p-1.5 text-todo-muted hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                title="Edit"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
              <button
                onClick={() => { if (window.confirm('Delete this todo?')) onDelete(todo.id) }}
                className="p-1.5 text-todo-muted hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          </div>

          {todo.description && (
            <p className={`text-sm text-todo-muted mt-1 ${todo.completed === 1 ? 'line-through' : ''}`}>
              {todo.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className={`px-2 py-0.5 text-xs rounded-md border ${getPriorityColor(todo.priority)}`}>
              {getPriorityLabel(todo.priority)}
            </span>
            <span className={`px-2 py-0.5 text-xs rounded-md border ${getCategoryColor(todo.category)}`}>
              {getCategoryLabel(todo.category)}
            </span>
            {todo.due_date && (
              <span
                className={`text-xs ${
                  overdue ? 'text-red-600 font-medium' : 'text-todo-muted'
                }`}
              >
                Due: {formatDate(todo.due_date)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoItem
