import { useState } from 'react'
import { Todo } from '../App'
import { saveTodos, loadTodos } from '../utils/storage'
import './TodoList.css'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onUpdateText: (id: number, text: string) => void
  onAdd: (text: string, priority: 'low' | 'medium' | 'high') => void
}

function TodoList({ todos, onToggle, onDelete, onUpdateText, onAdd }: TodoListProps) {
  const [inputText, setInputText] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState('')
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedText = inputText.trim()
    if (trimmedText) {
      onAdd(trimmedText, priority)
      setInputText('')
      setPriority('medium')
    }
  }

  const handleEdit = (todo: Todo) => {
    if (editingId !== null && editingId !== todo.id) {
      return
    }
    setEditingId(todo.id)
    setEditText(todo.text)
  }

  const handleSaveEdit = (id: number) => {
    if (editText.trim() && editText.length > 0) {
      onUpdateText(id, editText.trim())
      setEditingId(null)
      setEditText('')
    } else {
      setEditingId(null)
      setEditText('')
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditText('')
  }

  const handleToggle = (id: number) => {
    onToggle(id)
    setTimeout(() => {
      const updatedTodos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
      saveTodos(updatedTodos)
    }, 0)
    setInputText('')
  }

  return (
    <div className="todo-list">
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Add a new task..."
          className="todo-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
          className="priority-select"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button type="submit" className="add-btn">Add</button>
      </form>

      <div className="todos">
        {todos.length === 0 ? (
          <div className="empty-state">No tasks found</div>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggle(todo.id)}
                className="todo-checkbox"
              />
              {editingId === todo.id ? (
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={() => {
                      const currentTodo = todos.find(t => t.id === todo.id)
                      if (currentTodo && editingId === todo.id) {
                        handleSaveEdit(todo.id)
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        handleSaveEdit(todo.id)
                      }
                      if (e.key === 'Escape') {
                        e.preventDefault()
                        handleCancelEdit()
                      }
                    }}
                    className="edit-input"
                    autoFocus
                  />
                </div>
              ) : (
                <span 
                  className="todo-text"
                  onDoubleClick={() => handleEdit(todo)}
                >
                  {todo.text}
                </span>
              )}
              <span className={`priority-badge priority-${todo.priority}`}>
                {todo.priority}
              </span>
              <button
                onClick={() => onDelete(todo.id)}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default TodoList
