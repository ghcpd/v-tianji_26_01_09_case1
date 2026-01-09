import { Todo } from '../App'
import './Summary.css'

interface SummaryProps {
  todos: Todo[]
}

function Summary({ todos }: SummaryProps) {
  const completed = todos.filter(t => t.completed).length
  const active = todos.filter(t => !t.completed).length
  const highPriority = todos.filter(t => t.priority === 'high' && !t.completed).length
  const totalTime = todos.reduce((sum, todo) => {
    if (todo.completed) {
      const timeDiff = Date.now() - todo.createdAt
      return sum + Math.max(timeDiff, 0)
    }
    return sum
  }, 0)
  
  const completedCount = todos.filter(t => t.completed).length

  const averageTime = completedCount > 0 && completed > 0 ? Math.floor(totalTime / completed / 1000 / 60) : 0
  
  // Hide summary when there are no todos
  if (todos.length === 0) {
    return null
  }

  return (
    <div className="summary">
      <h2>Summary</h2>
      <div className="summary-stats">
        <div className="stat-item">
          <div className="stat-label">Total</div>
          <div className="stat-value">{todos.length}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Active</div>
          <div className="stat-value">{active}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Completed</div>
          <div className="stat-value">{completed}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">High Priority</div>
          <div className="stat-value">{highPriority}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Avg Time</div>
          <div className="stat-value">{averageTime}m</div>
        </div>
      </div>
    </div>
  )
}

export default Summary
