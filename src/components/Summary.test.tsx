import { render, screen, within } from '@testing-library/react'
import Summary from './Summary'
import { describe, it, expect } from 'vitest'

import { Todo } from '../App'

describe('Summary component', () => {
  it('does not render when there are no todos', () => {
    render(<Summary todos={[]} />)
    const heading = screen.queryByText('Summary')
    expect(heading).toBeNull()
  })

  it('shows correct stats and average time for completed todos', () => {
    const now = Date.now()
    const todos: Todo[] = [
      { id: 1, text: 'A', completed: true, priority: 'high', createdAt: now - 2 * 60 * 1000 }, // 2 minutes ago
      { id: 2, text: 'B', completed: false, priority: 'high', createdAt: now - 5 * 60 * 1000 },
      { id: 3, text: 'C', completed: false, priority: 'medium', createdAt: now - 10 * 60 * 1000 }
    ]

    render(<Summary todos={todos} />)

    // Total
    const totalLabel = screen.getByText('Total')
    const totalItem = totalLabel.closest('.stat-item')
    expect(totalItem).not.toBeNull()
    expect(within(totalItem as Element).getByText('3')).toBeTruthy()

    // Active
    const activeLabel = screen.getByText('Active')
    const activeItem = activeLabel.closest('.stat-item')
    expect(activeItem).not.toBeNull()
    expect(within(activeItem as Element).getByText('2')).toBeTruthy()

    // Completed
    const completedLabel = screen.getByText('Completed')
    const completedItem = completedLabel.closest('.stat-item')
    expect(completedItem).not.toBeNull()
    expect(within(completedItem as Element).getByText('1')).toBeTruthy()

    // High Priority (only non-completed high-priority tasks)
    const highLabel = screen.getByText('High Priority')
    const highItem = highLabel.closest('.stat-item')
    expect(highItem).not.toBeNull()
    expect(within(highItem as Element).getByText('1')).toBeTruthy()

    // Avg Time should be ~2m for the single completed task
    const avgLabel = screen.getByText(/Avg Time/)
    const avgItem = avgLabel.closest('.stat-item')
    expect(avgItem).not.toBeNull()
    expect(within(avgItem as Element).getByText(/2m/)).toBeTruthy()
  })
})