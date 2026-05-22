import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import type { Todo, TodoFilters, CreateTodoInput, TodoStats, UpdateTodoInput } from '@/types'
import * as todosApi from '@/api/todos'
import TodoList from './TodoList'
import TodoForm from './TodoForm'
import Filters from './Filters'
import Stats from './Stats'

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [todos, setTodos] = useState<Todo[]>([])
  const [stats, setStats] = useState<TodoStats | null>(null)
  const [filters, setFilters] = useState<TodoFilters>({
    category: 'all',
    priority: 'all',
    status: 'all',
    search: '',
  })
  const [showForm, setShowForm] = useState(false)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    setError('')
    try {
      const completedParam = filters.status === 'all' ? undefined : filters.status === 'completed' ? 'true' : 'false'
      const res = await todosApi.getAll({
        category: filters.category,
        priority: filters.priority,
        completed: completedParam,
        search: filters.search || undefined,
      })
      if (res.success && res.data) {
        setTodos(res.data.todos)
        setStats(res.data.stats)
      }
    } catch {
      setError('Failed to load data. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleCreate = async (data: CreateTodoInput) => {
    try {
      const response = await todosApi.create(data)
      if (response.success) {
        setShowForm(false)
        fetchData()
      }
    } catch {
      setError('Failed to create todo')
    }
  }

  const handleUpdate = async (id: number, data: UpdateTodoInput) => {
    try {
      const response = await todosApi.update(id, data)
      if (response.success) {
        setEditingTodo(null)
        fetchData()
      }
    } catch {
      setError('Failed to update todo')
    }
  }

  const handleToggle = async (id: number) => {
    try {
      await todosApi.toggle(id)
      fetchData()
    } catch {
      setError('Failed to toggle todo')
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await todosApi.del(id)
      fetchData()
    } catch {
      setError('Failed to delete todo')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-todo-bg">
      <header className="bg-white border-b border-todo-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-primary-600">Todo App</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/profile')}
                className="text-sm text-todo-muted hover:text-todo-text transition-colors"
              >
                {user?.username}
              </button>
              <button
                onClick={handleLogout}
                className="text-sm text-red-600 hover:text-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="lg:w-72 shrink-0">
            <div className="card mb-6">
              <button
                onClick={() => {
                  setEditingTodo(null)
                  setShowForm(true)
                }}
                className="btn-primary w-full mb-4"
              >
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add Todo
                </span>
              </button>
              <Stats stats={stats} />
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-todo-text mb-4">Filters</h3>
              <Filters filters={filters} onFilterChange={setFilters} />
            </div>
          </aside>

          <div className="flex-1">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            ) : (
              <TodoList
                todos={todos}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={(id) => {
                  const todo = todos.find((t) => t.id === id)
                  if (todo) {
                    setEditingTodo(todo)
                  }
                }}
              />
            )}
          </div>
        </div>
      </main>

      {showForm && !editingTodo && (
        <TodoForm
          onSubmit={handleCreate}
          onClose={() => setShowForm(false)}
        />
      )}

      {editingTodo && (
        <TodoForm
          todo={editingTodo}
          onSubmit={(data) => handleUpdate(editingTodo.id, data)}
          onClose={() => setEditingTodo(null)}
        />
      )}
    </div>
  )
}

export default Dashboard
