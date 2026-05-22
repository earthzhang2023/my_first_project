export const formatDate = (dateString: string | null): string => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-200'
    case 'medium':
      return 'bg-amber-100 text-amber-800 border-amber-200'
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

export const getCategoryColor = (category: string): string => {
  switch (category) {
    case 'work':
      return 'bg-blue-100 text-blue-800 border-blue-200'
    case 'life':
      return 'bg-purple-100 text-purple-800 border-purple-200'
    case 'study':
      return 'bg-indigo-100 text-indigo-800 border-indigo-200'
    case 'other':
      return 'bg-gray-100 text-gray-800 border-gray-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

export const getCategoryLabel = (category: string): string => {
  switch (category) {
    case 'work':
      return 'Work'
    case 'life':
      return 'Life'
    case 'study':
      return 'Study'
    case 'other':
      return 'Other'
    default:
      return category
  }
}

export const getPriorityLabel = (priority: string): string => {
  switch (priority) {
    case 'high':
      return 'High'
    case 'medium':
      return 'Medium'
    case 'low':
      return 'Low'
    default:
      return priority
  }
}

export const isOverdue = (dueDate: string | null, completed: boolean): boolean => {
  if (!dueDate || completed) return false
  const date = new Date(dueDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  date.setHours(0, 0, 0, 0)
  return date < today
}
