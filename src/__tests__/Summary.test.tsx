import { render, screen } from '@testing-library/react'
import Summary from '../components/Summary'
import { describe, it, expect } from 'vitest'

describe('Summary (visibility)', () => {
  it('is not rendered when there are no todos', () => {
    const { queryByText } = render(<Summary todos={[]} />)
    expect(queryByText('Summary')).toBeNull()
  })
})
