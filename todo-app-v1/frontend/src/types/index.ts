export interface User {
  id: number
  username: string
  created_at: string
  updated_at?: string
}

export interface Todo {
  id: number
  user_id: number
  title: string
  description: string
  category: 'work' | 'life' | 'study'
  priority: 'low' | 'medium' | 'high'
  completed: number
  due_date: string | null
  created_at: string
  updated_at: string
}

export interface TodoFilters {
  category: string
  priority: string
  status: string
  search: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface RegisterCredentials {
  username: string
  password: string
}

export interface AuthResponse {
  id: number
  username: string
  created_at: string
  token: string
}

export interface TodoStats {
  total: number
  completed: number
  pending: number
  by_category: Record<string, number>
  by_priority: Record<string, number>
}

export interface TodosResponse {
  todos: Todo[]
  stats: TodoStats
}

export interface CreateTodoInput {
  title: string
  description?: string
  category?: string
  priority?: string
  due_date?: string | null
}

export interface UpdateTodoInput {
  title?: string
  description?: string
  category?: string
  priority?: string
  due_date?: string | null
  completed?: boolean
}
