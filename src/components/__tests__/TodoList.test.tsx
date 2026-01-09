import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoList from '../TodoList'
import * as storage from '../../utils/storage'

vi.mock('../../utils/storage')

const sampleTodos = [
  { id: 1, text: 'Test', completed: false, priority: 'medium', createdAt: Date.now() }
]

test('toggling a todo does not call saveTodos from TodoList', async () => {
  const user = userEvent.setup()
  const onToggle = vi.fn()
  const onDelete = vi.fn()
  const onUpdateText = vi.fn()
  const onAdd = vi.fn()

  render(
    <TodoList
      todos={sampleTodos}
      onToggle={onToggle}
      onDelete={onDelete}
      onUpdateText={onUpdateText}
      onAdd={onAdd}
    />
  )

  const checkbox = screen.getByRole('checkbox')
  await user.click(checkbox)

  // parent handler should be called
  expect(onToggle).toHaveBeenCalledWith(1)
  // but internal saveTodos should NOT be called (TodoList shouldn't save directly)
  expect(storage.saveTodos).not.toHaveBeenCalled()
})
