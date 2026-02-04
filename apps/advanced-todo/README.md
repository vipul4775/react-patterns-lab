# Advanced Todo

Production-grade todo application demonstrating undo/redo patterns, state optimization, and localStorage persistence.

## Problem

Basic todo apps lack:
- History management for undo/redo
- Efficient filtering and derived state
- Persistent storage across sessions
- Performance optimization for large lists

## Solution

Command pattern for history management, memoization for performance, and localStorage for persistence.

## Implementation

### Undo/Redo Pattern

```javascript
const useTodoHistory = (initialState) => {
  const [history, setHistory] = useState([initialState])
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const setState = (newState) => {
    const newHistory = history.slice(0, currentIndex + 1)
    setHistory([...newHistory, newState])
    setCurrentIndex(currentIndex + 1)
  }
  
  const undo = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }
  
  return { state: history[currentIndex], setState, undo, redo }
}
```

### Performance Optimization

```javascript
// Memoize filtered results
const filteredTodos = useMemo(() => {
  return todos.filter(todo => {
    if (filter === 'active' && todo.completed) return false
    if (filter === 'completed' && !todo.completed) return false
    if (priorityFilter !== 'all' && todo.priority !== priorityFilter) return false
    return true
  })
}, [todos, filter, priorityFilter])

// Memoize statistics
const stats = useMemo(() => ({
  total: todos.length,
  active: todos.filter(t => !t.completed).length,
  completed: todos.filter(t => t.completed).length
}), [todos])
```

### Design Decisions

**History Management**
- Array-based history stack
- Slice on new action (discard redo branch)
- Current index pointer for navigation

**Filtering Strategy**
- Dual filters: status and priority
- Computed on-demand with memoization
- No duplicate state

**Persistence**
- Auto-save to localStorage on change
- Load on mount with error handling
- Serialization for complex objects

## Performance

- **Rendering**: React.memo prevents unnecessary child re-renders
- **Computation**: useMemo caches expensive filtering
- **Memory**: History limited to prevent unbounded growth
- **Storage**: Efficient serialization

## Trade-offs

**Undo/Redo**
- Pros: Full history, simple implementation
- Cons: Memory usage grows, needs pruning strategy

**Memoization**
- Pros: Prevents redundant calculations
- Cons: Memory overhead, complexity

**localStorage**
- Pros: Simple, persistent, no backend
- Cons: 5-10MB limit, synchronous API, no encryption

## Scalability

For 1000+ todos:
- Implement virtualization
- Add pagination or infinite scroll
- Consider IndexedDB for larger datasets
- Debounce localStorage writes

## Accessibility

- Keyboard shortcuts for undo/redo
- ARIA labels for actions
- Focus management
- Screen reader announcements

## Running

```bash
npm run dev
```

## Tech

- React 19
- Material-UI
- localStorage API
- Custom hooks (useTodoHistory, useLocalStorage)
