# Theme Switcher

Production-grade theme system with Context API, CSS variables, localStorage persistence, and system preference detection.

## Problem

Theme switching requires global state management, dynamic styling, persistent user preferences, and system theme detection.

## Solution

Context API for state, CSS custom properties for styling, localStorage for persistence, matchMedia for system detection.

## Implementation

### Theme Context

```javascript
const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  
  const changeTheme = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
  }
  
  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
```

Global theme state accessible anywhere without prop drilling.

### CSS Variables

```css
:root {
  --color-primary: #667eea;
  --color-background: #ffffff;
  --color-text: #333333;
}

.button {
  background: var(--color-primary);
  color: var(--color-text);
}
```

Dynamic updates via JavaScript:
```javascript
const root = document.documentElement
root.style.setProperty('--color-primary', '#667eea')
```

**Why CSS Variables**
- Native browser support
- No CSS-in-JS overhead
- Cascade and inheritance
- Better performance than inline styles

### System Preference Detection

```javascript
const getSystemTheme = () => {
  return window.matchMedia('(prefers-color-scheme: dark)').matches 
    ? 'dark' 
    : 'light'
}

useEffect(() => {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
  
  const handleChange = (e) => {
    if (!localStorage.getItem('theme')) {
      setTheme(e.matches ? 'dark' : 'light')
    }
  }

  mediaQuery.addEventListener('change', handleChange)
  return () => mediaQuery.removeEventListener('change', handleChange)
}, [])
```

Respects OS settings, auto-updates on system change, allows user override.

### Design Decisions

**Persistence Strategy**
```javascript
// Save on change
useEffect(() => {
  localStorage.setItem('theme', theme)
}, [theme])

// Load on mount
useEffect(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    setTheme(savedTheme)
  } else {
    setTheme(getSystemTheme())
  }
}, [])
```

User preference takes precedence over system preference.

**FOUC Prevention**
```javascript
const [mounted, setMounted] = useState(false)

useEffect(() => {
  setMounted(true)
}, [])

if (!mounted) return null
```

Prevents flash of unstyled content during theme initialization.

## Performance

- CSS variables: Native, no runtime overhead
- Context optimization: useMemo for value
- Minimal re-renders: Only theme consumers update
- Efficient storage: Single localStorage key

## Trade-offs

**CSS Variables**
- Pros: Native, performant, no bundle size
- Cons: Limited IE support (not an issue in 2026)

**localStorage**
- Pros: Simple, persistent, synchronous
- Cons: 5-10MB limit, no encryption

**Context API**
- Pros: Global state, no prop drilling
- Cons: Re-render considerations

## Scalability

For production:
- Custom theme builder
- Theme scheduling (auto dark at night)
- Sync across tabs
- Theme preview
- Smooth transitions

## Accessibility

- Respect prefers-reduced-motion
- Sufficient color contrast (WCAG AA)
- Focus indicators
- Screen reader announcements

## Running

```bash
npm run dev
```

## Tech

React 19, CSS Custom Properties, matchMedia API, Material-UI, Context API, localStorage
