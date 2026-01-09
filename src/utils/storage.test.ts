import { describe, it, expect, beforeEach, vi } from 'vitest'
import { saveTodos, loadTodos, clearTodos } from '../utils/storage'
import { Todo } from '../App'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

describe('storage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('saveTodos', () => {
    it('should save todos to localStorage', () => {
      const todos: Todo[] = [
        { id: 1, text: 'Test', completed: false, priority: 'medium', createdAt: 123 }
      ]
      saveTodos(todos)
      expect(localStorageMock.setItem).toHaveBeenCalledWith('todos_data', JSON.stringify(todos))
    })

    it('should handle errors gracefully', () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error('Storage error')
      })
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      saveTodos([])
      expect(consoleSpy).toHaveBeenCalledWith('Failed to save todos:', expect.any(Error))
      consoleSpy.mockRestore()
    })
  })

  describe('loadTodos', () => {
    it('should load todos from localStorage', () => {
      const todos: Todo[] = [
        { id: 1, text: 'Test', completed: false, priority: 'medium', createdAt: 123 }
      ]
      localStorageMock.getItem.mockReturnValue(JSON.stringify(todos))
      const result = loadTodos()
      expect(result).toEqual(todos)
    })

    it('should return empty array if no data', () => {
      localStorageMock.getItem.mockReturnValue(null)
      const result = loadTodos()
      expect(result).toEqual([])
    })

    it('should filter invalid todos', () => {
      const data = [
        { id: 1, text: 'Valid', completed: false, priority: 'medium', createdAt: 123 },
        { invalid: true }
      ]
      localStorageMock.getItem.mockReturnValue(JSON.stringify(data))
      const result = loadTodos()
      expect(result).toEqual([{ id: 1, text: 'Valid', completed: false, priority: 'medium', createdAt: 123 }])
    })

    it('should handle errors gracefully', () => {
      localStorageMock.getItem.mockImplementation(() => {
        throw new Error('Storage error')
      })
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      const result = loadTodos()
      expect(result).toEqual([])
      expect(consoleSpy).toHaveBeenCalledWith('Failed to load todos:', expect.any(Error))
      consoleSpy.mockRestore()
    })
  })

  describe('clearTodos', () => {
    it('should clear todos from localStorage', () => {
      clearTodos()
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('todos_data')
    })

    it('should handle errors gracefully', () => {
      localStorageMock.removeItem.mockImplementation(() => {
        throw new Error('Storage error')
      })
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
      clearTodos()
      expect(consoleSpy).toHaveBeenCalledWith('Failed to clear todos:', expect.any(Error))
      consoleSpy.mockRestore()
    })
  })
})