import { render, screen } from '@testing-library/react'
import Filter from '../Filter'

test('shows pluralized task label correctly', () => {
  render(<Filter currentFilter="all" onFilterChange={() => {}} todoCount={0} />)
  expect(screen.getByText(/0/i)).toBeInTheDocument()
  // Expect plural 'tasks' for 0
  expect(screen.getByText(/0 tasks/i)).toBeInTheDocument()
})
