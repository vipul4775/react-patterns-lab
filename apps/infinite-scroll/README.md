# Infinite Scroll

Production-grade infinite scroll implementation using Intersection Observer API for efficient viewport detection and progressive content loading.

## Problem

Loading large datasets upfront degrades performance and wastes bandwidth. Users typically view only a fraction of available content.

## Solution

Progressive loading triggered by viewport intersection. Only fetch and render content as users scroll, maintaining constant memory footprint regardless of total dataset size.

## Implementation

### Core Pattern

```javascript
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !loading && hasMore) {
    loadMore()
  }
}, { threshold: 1.0 })

observer.observe(lastItemRef.current)
```

### Why Intersection Observer

- **Performance**: No scroll event listeners (passive observation)
- **Accuracy**: Native browser API for viewport calculations
- **Efficiency**: Automatic cleanup and batched callbacks
- **Battery**: Reduced CPU usage vs polling

### Design Decisions

**Pagination Strategy**
- 20 items per page (balance between requests and UX)
- Maximum 5 pages (100 items) for demo
- 1s simulated API delay

**Observer Attachment**
- Attached to last item in list
- Triggers when last item enters viewport
- Automatic cleanup on unmount

**State Management**
- Loading state prevents duplicate requests
- HasMore flag stops unnecessary API calls
- Items accumulate in single array

## Performance

- **Memory**: O(n) where n = loaded items
- **Rendering**: Only visible items in DOM
- **Network**: Lazy loading reduces initial payload
- **CPU**: No scroll event listeners

## Trade-offs

**Pros**
- Efficient for large datasets
- Smooth user experience
- Reduced initial load time
- Lower bandwidth usage

**Cons**
- Complex state management
- SEO challenges (content not in initial HTML)
- Scroll position restoration complexity
- Requires loading states

## Scalability

For production with 10,000+ items, combine with virtualization:
- Render only visible items
- Recycle DOM nodes
- Maintain constant memory usage

## Accessibility

- Loading announcements for screen readers
- Keyboard navigation support
- Focus management during content insertion
- Error state handling

## Running

```bash
npm run dev
```

## Tech

- React 19
- Intersection Observer API
- Material-UI
