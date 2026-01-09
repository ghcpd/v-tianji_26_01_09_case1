import { Todo } from '../App'

const STORAGE_KEY = 'todos_data'

export function saveTodos(todos: Todo[]): void {
  try {
    const data = JSON.stringify(todos)
    localStorage.setItem(STORAGE_KEY, data)
  } catch (error) {
    console.error('Failed to save todos:', error)
  }
}

export function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data && data.length > 0) {
      const parsed = JSON.parse(data)
      if (Array.isArray(parsed)) {
        return parsed.filter((todo: any) => todo && typeof todo.id === 'number')
      }
    }
  } catch (error) {
    console.error('Failed to load todos:', error)
  }
  return []
}

export function clearTodos(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Failed to clear todos:', error)
  }
}
