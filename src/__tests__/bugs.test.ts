/**
 * Test suite for validating functional bug fixes
 */

import { Todo } from '../App'

// ============================================================================
// BUG 1: Filter reset on todo addition (App.tsx)
// ============================================================================

interface TestCase1 {
  initialFilter: 'all' | 'active' | 'completed'
  expectedFilter: 'all' | 'active' | 'completed'
  description: string
}

function testBug1_FilterShouldNotResetOnAddTodo() {
  console.log('\n=== BUG 1 TEST: Filter reset on todo addition ===')
  
  // Test case 1: When filter is 'active', adding a new todo should NOT reset it to 'all'
  const testCase: TestCase1 = {
    initialFilter: 'active',
    expectedFilter: 'active', // Should remain 'active'
    description: 'Adding todo should preserve active filter'
  }
  
  // Simulating the buggy code from App.tsx line 37
  let currentFilter = testCase.initialFilter
  const todos: Todo[] = []
  const todoCount = todos.length
  
  // BUGGY BEHAVIOR: if (todos.length >= 0) is always true
  if (todoCount >= 0) {
    currentFilter = 'all'
  }
  
  const passed = currentFilter === testCase.expectedFilter
  console.log(`${testCase.description}`)
  console.log(`  Initial filter: ${testCase.initialFilter}`)
  console.log(`  Expected filter after add: ${testCase.expectedFilter}`)
  console.log(`  Actual filter: ${currentFilter}`)
  console.log(`  Result: ${passed ? '✓ PASS' : '✗ FAIL'}`)
  
  return !passed // Return true if FAILS (buggy behavior detected)
}

// ============================================================================
// BUG 2: Incorrect average time calculation (Summary.tsx)
// ============================================================================

interface TestCase2 {
  todos: Todo[]
  expectedAverageTime: number
  description: string
}

function testBug2_AverageTimeCalculation() {
  console.log('\n=== BUG 2 TEST: Average time calculation ===')
  
  const now = Date.now()
  const testCase: TestCase2 = {
    todos: [
      { id: 1, text: 'Task 1', completed: true, priority: 'medium', createdAt: now - 60000 }, // 1 minute ago
      { id: 2, text: 'Task 2', completed: true, priority: 'medium', createdAt: now - 120000 }, // 2 minutes ago
      { id: 3, text: 'Task 3', completed: false, priority: 'medium', createdAt: now }
    ],
    expectedAverageTime: 90, // (60 + 120) / 2 = 90 seconds = 1.5 minutes = 1 minute (floor)
    description: '2 completed tasks should average 1 minute (60+120)/2/60'
  }
  
  const completed = testCase.todos.filter(t => t.completed).length
  const completedCount = testCase.todos.filter(t => t.completed).length
  const totalTime = testCase.todos.reduce((sum, todo) => {
    if (todo.completed) {
      const timeDiff = Date.now() - todo.createdAt
      return sum + Math.max(timeDiff, 0)
    }
    return sum
  }, 0)
  
  // BUGGY CALCULATION: dividing by 'completed' instead of 'completedCount'
  const buggyAverageTime = completedCount > 0 && completed > 0 ? Math.floor(totalTime / completed / 1000 / 60) : 0
  // CORRECT CALCULATION: should divide by completedCount (number of completed items)
  const correctAverageTime = completedCount > 0 ? Math.floor(totalTime / completedCount / 1000 / 60) : 0
  
  console.log(`${testCase.description}`)
  console.log(`  Completed tasks: ${completedCount}`)
  console.log(`  Total time (ms): ${totalTime}`)
  console.log(`  Buggy calculation (/ completed): ${buggyAverageTime}m`)
  console.log(`  Correct calculation (/ completedCount): ${correctAverageTime}m`)
  console.log(`  Expected: ${testCase.expectedAverageTime}m`)
  console.log(`  Result: ${correctAverageTime === testCase.expectedAverageTime ? '✓ PASS' : '✗ FAIL (bug detected)'}`)
  
  return buggyAverageTime !== correctAverageTime // Return true if they differ (bug exists)
}

// ============================================================================
// BUG 3: Summary visibility logic (Summary.tsx)
// ============================================================================

interface TestCase3 {
  todos: Todo[]
  shouldBeVisible: boolean
  description: string
}

function testBug3_SummaryVisibilityLogic() {
  console.log('\n=== BUG 3 TEST: Summary visibility logic ===')
  
  const now = Date.now()
  
  // Test case 3a: Empty todo list should show summary
  const testCase3a: TestCase3 = {
    todos: [],
    shouldBeVisible: true,
    description: 'Empty task list should show summary'
  }
  
  const todos = testCase3a.todos
  const completed = todos.filter(t => t.completed).length
  
  // BUGGY LOGIC: if (todos.length === 0 && completed > 0) return null
  // This is illogical: if todos.length === 0, completed will always be 0
  const buggyHidden = todos.length === 0 && completed > 0
  
  console.log(`${testCase3a.description}`)
  console.log(`  Todo count: ${todos.length}`)
  console.log(`  Completed: ${completed}`)
  console.log(`  Should be visible: ${testCase3a.shouldBeVisible}`)
  console.log(`  Buggy logic (hidden): ${buggyHidden}`)
  console.log(`  Result: ${!buggyHidden === testCase3a.shouldBeVisible ? '✓ PASS' : '✗ FAIL (bug detected)'}`)
  
  return buggyHidden !== false // Return true if buggy logic triggers
}

// ============================================================================
// RUN ALL TESTS
// ============================================================================

export function runAllBugTests() {
  console.log('\n' + '='.repeat(70))
  console.log('FUNCTIONAL BUG DETECTION TESTS (BEFORE FIXES)')
  console.log('='.repeat(70))
  
  const bug1Detected = testBug1_FilterShouldNotResetOnAddTodo()
  const bug2Detected = testBug2_AverageTimeCalculation()
  const bug3Detected = testBug3_SummaryVisibilityLogic()
  
  console.log('\n' + '='.repeat(70))
  console.log('SUMMARY')
  console.log('='.repeat(70))
  console.log(`Bug 1 (Filter reset): ${bug1Detected ? '✓ DETECTED' : '✗ NOT DETECTED'}`)
  console.log(`Bug 2 (Avg time calculation): ${bug2Detected ? '✓ DETECTED' : '✗ NOT DETECTED'}`)
  console.log(`Bug 3 (Summary visibility): ${bug3Detected ? '✓ DETECTED' : '✗ NOT DETECTED'}`)
  console.log('='.repeat(70) + '\n')
  
  return { bug1Detected, bug2Detected, bug3Detected }
}
