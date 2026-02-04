# Custom useFetch Hook

Production-grade data fetching hook with AbortController, error handling, caching, retry logic, and dependency management.

## Problem

Data fetching requires:
- Request cancellation (prevent memory leaks)
- Error handling and retry logic
- Caching to avoid redundant requests
- Loading and error states
- Dependency-based refetching

## Solution

Custom hook abstracting fetch complexity with advanced features: abort, retry, cache, and lifecycle management.

## Implementation

### Core Hook

```javascript
export function useFetch(url, options = {}, dependencies = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const abortControllerRef = useRef(null)
  const isMountedRef = useRef(true)
  const cacheRef = useRef(new Map())

  // Fetch with abort, retry, cache
  const fetchData = useCallback(async (attemptNumber = 0) => {
    // Check cache
    if (cache && cacheRef.current.has(url)) {
      setData(cacheRef.current.get(url))
      return
    }

    // Create abort controller
    abortControllerRef.current = new AbortController()
    
    try {
      const response = await fetch(url, {
        signal: abortControllerRef.current.signal
      })
      
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      
      const result = await response.json()
      
      if (isMountedRef.current) {
        setData(result)
        if (cache) cacheRef.current.set(url, result)
      }
    } catch (err) {
      if (err.name === 'AbortError') return
      
      // Retry logic
      if (attemptNumber < retries) {
        setTimeout(() => fetchData(attemptNumber + 1), retryDelay)
        return
      }
      
      if (isMountedRef.current) setError(err.message)
    }
  }, [url, cache, retries, retryDelay])

  return { data, loading, error, refetch, abort }
}
```

### Design Decisions

**AbortController**
- Cancels in-flight requests on unmount
- Prevents race conditions
- Avoids memory leaks from stale requests
- Essential for component lifecycle management

**Retry Logic**
- Configurable attempts and delay
- Exponential backoff possible
- Handles transient failures
- User feedback during retries

**Caching Strategy**
- In-memory Map for speed
- URL-based keys
- No expiration (simple implementation)
- Production: Add TTL, size limits, LRU eviction

**Memory Leak Prevention**
```javascript
const isMountedRef = useRef(true)

useEffect(() => {
  isMountedRef.current = true
  return () => {
    isMountedRef.current = false
  }
}, [])

// Only update if mounted
if (isMountedRef.current) {
  setData(result)
}
```

## Performance

- **Network**: Caching reduces redundant requests
- **Memory**: Abort prevents accumulation of pending requests
- **CPU**: Memoized callbacks prevent recreation
- **UX**: Loading states provide feedback

## Trade-offs

**AbortController**
- Pros: Prevents leaks, handles race conditions
- Cons: Requires polyfill for older browsers

**Caching**
- Pros: Instant subsequent loads, reduced bandwidth
- Cons: Memory usage, stale data risk, invalidation complexity

**Retry Logic**
- Pros: Handles transient failures
- Cons: Increased latency, potential for cascading failures

## Scalability

For production:
- Request deduplication (multiple components, same URL)
- Optimistic updates
- Background refetching
- Suspense integration
- TypeScript generics for type safety

## Comparison with Libraries

**vs React Query**
- React Query: Feature-rich, larger bundle, caching strategies
- useFetch: Lightweight, educational, full control

**vs SWR**
- SWR: Stale-while-revalidate, automatic revalidation
- useFetch: Simpler, explicit control

**vs Axios**
- Axios: Full HTTP client, interceptors, transforms
- useFetch: React-specific, hooks-based, minimal

## Running

```bash
npm run dev
```

## Tech

- React 19
- Fetch API
- AbortController
- Material-UI
