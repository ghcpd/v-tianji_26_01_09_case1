import { useState, useEffect } from 'react'
import TodoList from './components/TodoList'
import Filter from './components/Filter'
import Summary from './components/Summary'
import Settings from './components/Settings'
import { saveTodos, loadTodos } from './utils/storage'
import './App.css'

export interface Todo {
  id: number
  text: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  createdAt: number
}

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')
  const [showSettings, setShowSettings] = useState(false)
  const [autoSave, setAutoSave] = useState(false)

  useEffect(() => {
    const loadedTodos = loadTodos()
    setTodos(loadedTodos)
  }, [])

  const addTodo = (text: string, priority: 'low' | 'medium' | 'high' = 'medium') => {
    const timestamp = Date.now()
    const newTodo: Todo = {
      id: timestamp,
      text,
      completed: false,
      priority,
      createdAt: timestamp
    }
    setTodos(prevTodos => {
      const updatedTodos = [...prevTodos, newTodo]
      if (autoSave) {
        saveTodos(updatedTodos)
      }
      return updatedTodos
    })
  }

  const toggleTodo = (id: number) => {
    setTodos(prevTodos => {
      const updated = prevTodos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
      if (autoSave) {
        setTimeout(() => saveTodos(updated), 0)
      }
      return updated
    })
  }

  const deleteTodo = (id: number) => {
    setTodos(prevTodos => {
      const newTodos = prevTodos.filter(todo => todo.id !== id)
      if (autoSave) {
        saveTodos(newTodos)
      }
      return newTodos
    })
  }

  const updateTodoText = (id: number, text: string) => {
    setTodos(prevTodos => {
      const exists = prevTodos.some(todo => todo.id === id)
      if (!exists) return prevTodos
      const updated = prevTodos.map(todo => 
        todo.id === id ? { ...todo, text } : todo
      )
      if (autoSave) {
        saveTodos(updated)
      }
      return updated
    })
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed === true
    return true
  })

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <button 
          className="settings-btn"
          onClick={() => setShowSettings(!showSettings)}
        >
          Settings
        </button>
      </header>
      
      <div className="app-content">
        <div className="main-panel">
          <Filter 
            currentFilter={filter} 
            onFilterChange={setFilter}
            todoCount={todos.length}
          />
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdateText={updateTodoText}
            onAdd={addTodo}
          />
        </div>
        
        <div className="sidebar">
          <Summary todos={todos} />
          {showSettings && (
            <Settings
              autoSave={autoSave}
              onAutoSaveChange={setAutoSave}
              onClose={() => setShowSettings(false)}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default App
