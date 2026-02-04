# Modal System

Production-grade modal/dialog system with portals, focus management, and accessibility compliance.

## Problem

Modals require:
- Rendering outside DOM hierarchy (z-index issues)
- Focus trapping for keyboard navigation
- Accessibility (ARIA, screen readers)
- Body scroll locking
- Global state management

## Solution

React Portals for rendering, custom focus trap implementation, Context API for state, and comprehensive accessibility features.

## Implementation

### Portal Rendering

```javascript
import { createPortal } from 'react-dom'

return createPortal(
  <div className="modal-overlay">
    {/* Modal content */}
  </div>,
  document.body
)
```

**Why Portals**
- Renders at root level (avoids z-index conflicts)
- Maintains React event bubbling
- Escapes overflow:hidden containers
- Clean DOM structure

### Focus Trap

```javascript
const handleTabKey = (e) => {
  const focusableElements = modalRef.current.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )
  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  if (e.shiftKey && document.activeElement === firstElement) {
    lastElement.focus()
    e.preventDefault()
  } else if (!e.shiftKey && document.activeElement === lastElement) {
    firstElement.focus()
    e.preventDefault()
  }
}
```

**Why Focus Trap**
- Prevents focus from escaping modal
- Maintains keyboard navigation context
- Required for accessibility compliance
- Improves UX for keyboard users

### Design Decisions

**Context API**
- Global modal state management
- Multiple modals support
- Stacking order management
- Centralized open/close logic

**Keyboard Handling**
- ESC: Close modal
- Tab: Navigate forward
- Shift+Tab: Navigate backward
- Enter: Submit/confirm

**Body Scroll Lock**
```javascript
useEffect(() => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  }
  return () => {
    document.body.style.overflow = 'unset'
  }
}, [isOpen])
```

## Accessibility

### ARIA Implementation

```javascript
<div 
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  aria-describedby="modal-description"
>
  <h2 id="modal-title">{title}</h2>
  <div id="modal-description">{description}</div>
</div>
```

### Focus Management
- Save focus on open
- Restore focus on close
- Trap focus within modal
- Auto-focus first interactive element

### Screen Reader Support
- Proper ARIA roles and attributes
- Descriptive labels
- State announcements
- Semantic HTML

## Performance

- **Rendering**: Conditional rendering (unmount when closed)
- **Memory**: Cleanup on unmount
- **Events**: useCallback for stable references
- **Re-renders**: Context optimization with useMemo

## Trade-offs

**Portals**
- Pros: Clean DOM, no z-index issues
- Cons: Event bubbling complexity, testing challenges

**Focus Trap**
- Pros: Accessibility, better UX
- Cons: Implementation complexity, edge cases

**Context API**
- Pros: Global state, no prop drilling
- Cons: Re-render considerations, testing setup

## Scalability

For complex applications:
- Modal stacking with z-index management
- Animation library integration
- Nested modal support
- Queue system for sequential modals

## Running

```bash
npm run dev
```

## Tech

- React 19
- React Portals
- Material-UI
- Context API
- ARIA specifications
