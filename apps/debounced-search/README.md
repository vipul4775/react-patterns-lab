# Debounced Search

Production-grade search input with debouncing to optimize API calls and improve performance.

## Problem

Real-time search triggers API calls on every keystroke, causing:
- Excessive network requests
- Server load
- Race conditions
- Poor UX with rapid state changes

## Solution

Debounce input changes to delay API calls until user stops typing. Reduces requests by 80-90% while maintaining responsive feel.

## Implementation

### Debounce Pattern

```javascript
useEffect(() => {
  const timer = setTimeout(() => {
    onChange(inputValue)
  }, delay)

  return () => clearTimeout(timer)
}, [inputValue, delay, onChange])
```

### Why This Works

- Timer resets on each keystroke
- Callback fires only after delay period of inactivity
- Cleanup function prevents memory leaks
- Configurable delay (default 500ms)

### Design Decisions

**Delay Timing**
- 500ms: Balance between responsiveness and efficiency
- Too short: Excessive requests
- Too long: Feels sluggish

**Component Architecture**
- Separated input and results components
- Mock API service for testing
- Reusable debounce logic

**State Management**
- Loading state for UX feedback
- Error handling for failed requests
- Clear functionality to reset search

## Performance

- **Network**: 80-90% reduction in API calls
- **CPU**: Reduced re-renders
- **Memory**: Proper cleanup prevents leaks
- **UX**: Smooth, responsive interface

## Trade-offs

**Pros**
- Significant reduction in API calls
- Better server resource utilization
- Improved user experience
- Simple implementation

**Cons**
- Slight delay before search executes
- Requires careful cleanup
- May need adjustment per use case

## Race Condition Handling

```javascript
useEffect(() => {
  let cancelled = false
  
  const search = async () => {
    const results = await api.search(query)
    if (!cancelled) {
      setResults(results)
    }
  }
  
  search()
  return () => { cancelled = true }
}, [query])
```

## Accessibility

- ARIA labels for screen readers
- Keyboard navigation support
- Loading state announcements
- Clear button for easy reset

## Running

```bash
npm run dev
```

## Tech

- React 19
- Material-UI
- Custom debounce hook
