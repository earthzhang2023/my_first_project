import apiClient from './client'
import type { Todo, ApiResponse, CreateTodoInput, UpdateTodoInput, TodoStats, TodosResponse } from '@/types'

export const getAll = async (filters: { category?: string; priority?: string; completed?: string; search?: string } = {}): Promise<ApiResponse<TodosResponse>> => {
  const params = new URLSearchParams()
  if (filters.category && filters.category !== 'all') params.set('category', filters.category)
  if (filters.priority && filters.priority !== 'all') params.set('priority', filters.priority)
  if (filters.completed && filters.completed !== 'all') params.set('completed', filters.completed)
  if (filters.search) params.set('search', filters.search)

  const url = params.toString() ? `/todos?${params.toString()}` : '/todos'
  const response = await apiClient.get<ApiResponse<TodosResponse>>(url)
  return response.data
}

export const getStats = async (): Promise<ApiResponse<TodoStats>> => {
  const response = await apiClient.get<ApiResponse<TodoStats>>('/todos/stats')
  return response.data
}

export const create = async (data: CreateTodoInput): Promise<ApiResponse<Todo>> => {
  const response = await apiClient.post<ApiResponse<Todo>>('/todos', data)
  return response.data
}

export const update = async (id: number, data: UpdateTodoInput): Promise<ApiResponse<Todo>> => {
  const response = await apiClient.put<ApiResponse<Todo>>(`/todos/${id}`, data)
  return response.data
}

export const del = async (id: number): Promise<ApiResponse<{ message: string }>> => {
  const response = await apiClient.delete<ApiResponse<{ message: string }>>(`/todos/${id}`)
  return response.data
}

export const toggle = async (id: number): Promise<ApiResponse<Todo>> => {
  const response = await apiClient.patch<ApiResponse<Todo>>(`/todos/${id}/toggle`)
  return response.data
}
