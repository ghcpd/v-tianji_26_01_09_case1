import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import TodoList from '../components/TodoList'
import { describe, it, beforeEach, expect, vi } from 'vitest'

const STORAGE_KEY = 'todos_data'

describe('TodoList (functional)', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('calls onToggle but does not persist to localStorage from the filtered view', async () => {
    const todos = [
      { id: 1, text: 'one', completed: false, priority: 'medium', createdAt: Date.now() }
    ]

    const onToggle = vi.fn()
    const onDelete = vi.fn()
    const onUpdateText = vi.fn()
    const onAdd = vi.fn()

    render(
      <TodoList
        todos={todos}
        onToggle={onToggle}
        onDelete={onDelete}
        onUpdateText={onUpdateText}
        onAdd={onAdd}
      />
    )

    const checkbox = screen.getByRole('checkbox') as HTMLInputElement
    expect(checkbox.checked).toBe(false)

    fireEvent.click(checkbox)

    await waitFor(() => expect(onToggle).toHaveBeenCalledTimes(1))

    // BUG: TodoList should NOT write to localStorage (parent is responsible for persistence)
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull()
  })
})
