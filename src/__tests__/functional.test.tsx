import React from 'react'
import { render, screen, fireEvent, within } from '@testing-library/react'
import App from '../App'

beforeEach(() => {
  localStorage.clear()
})

test('toggling a todo while filtered does not remove other todos from storage (auto-save)', async () => {
  render(<App />)

  // open settings and enable auto-save
  fireEvent.click(screen.getByText('Settings'))
  const checkbox = screen.getByLabelText('Auto-save tasks') as HTMLInputElement
  fireEvent.click(checkbox)
  expect(checkbox.checked).toBe(true)

  // add two todos
  const input = screen.getByPlaceholderText('Add a new task...') as HTMLInputElement
  const addBtn = screen.getByText('Add')

  fireEvent.change(input, { target: { value: 'first' } })
  fireEvent.click(addBtn)

  fireEvent.change(input, { target: { value: 'second' } })
  fireEvent.click(addBtn)

  // storage should have two todos
  let stored = JSON.parse(localStorage.getItem('todos_data') || '[]')
  expect(stored.length).toBe(2)

  // toggle the first todo to completed
  const firstText = screen.getByText('first')
  const firstItem = firstText.closest('.todo-item') as HTMLElement
  const firstCheckbox = firstItem.querySelector('input[type="checkbox"]') as HTMLInputElement
  fireEvent.click(firstCheckbox)

  // switch to Completed filter (filter button specifically)
  fireEvent.click(screen.getByRole('button', { name: 'Completed' }))

  // toggle it back to active
  const completedText = screen.getByText('first')
  const completedItem = completedText.closest('.todo-item') as HTMLElement
  const completedCheckbox = completedItem.querySelector('input[type="checkbox"]') as HTMLInputElement
  fireEvent.click(completedCheckbox)

  // ensure storage still has both todos
  stored = JSON.parse(localStorage.getItem('todos_data') || '[]')
  expect(stored.length).toBe(2)
  const texts = stored.map((t: any) => t.text)
  expect(texts).toEqual(expect.arrayContaining(['first', 'second']))
})

test('editing todo text triggers auto-save', () => {
  render(<App />)

  // enable auto-save
  fireEvent.click(screen.getByText('Settings'))
  const checkbox = screen.getByLabelText('Auto-save tasks') as HTMLInputElement
  fireEvent.click(checkbox)
  expect(checkbox.checked).toBe(true)

  // add a todo
  const input = screen.getByPlaceholderText('Add a new task...') as HTMLInputElement
  const addBtn = screen.getByText('Add')
  fireEvent.change(input, { target: { value: 'edit me' } })
  fireEvent.click(addBtn)

  // double-click to edit
  const todoText = screen.getByText('edit me')
  fireEvent.doubleClick(todoText)

  const editInput = screen.getByDisplayValue('edit me') as HTMLInputElement
  fireEvent.change(editInput, { target: { value: 'edited' } })
  fireEvent.keyDown(editInput, { key: 'Enter', code: 'Enter' })

  const stored = JSON.parse(localStorage.getItem('todos_data') || '[]')
  expect(stored[0].text).toBe('edited')
})
