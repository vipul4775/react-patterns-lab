# React Patterns Lab

Production-grade implementations of advanced React patterns, performance optimization techniques, and browser API integrations. Built with Material-UI and modern tooling.

## Implementations

| Pattern | Focus Areas | Tech |
|---------|-------------|------|
| **Infinite Scroll** | Intersection Observer, performance, windowing | React 19, MUI |
| **Debounced Search** | Input optimization, custom hooks, API integration | React 19, MUI |
| **Advanced Todo** | Undo/redo, filters, localStorage, state optimization | React 19, MUI |
| **Modal System** | Portals, context, accessibility, focus management | React 19, MUI |
| **Custom useFetch** | AbortController, error handling, caching, retries | React 19, MUI |
| **Form Validation** | Controlled inputs, validation patterns, reusability | React 19, MUI |
| **Virtualized List** | Windowing, memoization, render optimization | React 19, MUI |
| **Auth Flow** | Protected routes, context, token management | React 19, MUI, Router |
| **Drag & Drop** | State normalization, event handling, performance | React 19, MUI |
| **Theme Switcher** | Context, CSS variables, system preference detection | React 19, MUI |

## Quick Start

```bash
# Install
npm install

# Run any implementation
npm run dev:infinite-scroll
npm run dev:debounced-search
npm run dev:advanced-todo
npm run dev:modal-system
npm run dev:custom-usefetch
npm run dev:form-validation
npm run dev:virtualized-list
npm run dev:auth-flow
npm run dev:drag-drop-board
npm run dev:theme-switcher

# Build
npm run build:all              # All implementations
npm run build:infinite-scroll  # Specific implementation

# Maintenance
npm run lint                   # Lint all code
npm run clean:dist             # Remove build artifacts
npm run reinstall              # Clean reinstall
```

Apps start on `http://localhost:5173`

## Structure

```
react-patterns-lab/
├── apps/
│   ├── infinite-scroll/
│   ├── debounced-search/
│   ├── advanced-todo/
│   ├── modal-system/
│   ├── custom-usefetch/
│   ├── form-validation/
│   ├── virtualized-list/
│   ├── auth-flow/
│   ├── drag-drop-board/
│   └── theme-switcher/
├── package.json           # Monorepo config
├── eslint.config.js       # Shared linting
└── vite.config.js         # Base build config
```

## Patterns & Techniques

### React Patterns
- Custom hooks with advanced features (caching, retries, abort)
- Context API for state management
- Portals for modal rendering
- Controlled component patterns
- Component composition
- State normalization
- Undo/redo implementation

### Performance
- React.memo for component memoization
- useCallback & useMemo for optimization
- Virtual scrolling / windowing
- Debouncing & throttling
- Lazy loading
- Code splitting

### Browser APIs
- Intersection Observer for infinite scroll
- Drag and Drop API
- LocalStorage with serialization
- matchMedia for system preferences
- AbortController for request cancellation

### Accessibility
- ARIA attributes
- Focus management and trapping
- Keyboard navigation
- Screen reader support

## Tech Stack

- **React 19.2.0** - Latest stable
- **Material-UI 7.3.7** - Component library
- **Emotion 11.14** - CSS-in-JS
- **Vite 7.2.4** - Build tool
- **React Router 6.28.0** - Routing
- **ESLint 9.39** - Linting

## Architecture

### Monorepo Structure
- Shared dependencies via npm workspaces
- Single `node_modules` at root
- Consistent versions across all apps
- Shared ESLint and Vite configs

### App Structure
Each app contains:
- `src/` - Source code
- `index.html` - Entry point
- `vite.config.js` - Build config (extends root)
- `package.json` - Minimal config (no dependencies)

## Troubleshooting

### Port in use
```bash
lsof -ti:5173 | xargs kill -9
# or
npm run dev:infinite-scroll -- --port 5174
```

### Dependencies not found
```bash
npm install
```

### Wrong directory
```bash
pwd  # Should show: .../react-patterns-lab
```

## Adding Dependencies

```bash
npm install <package>      # Runtime dependency
npm install -D <package>   # Dev dependency
```

Dependencies are shared across all apps.

## Requirements

- Node.js >= 18.0.0
- npm >= 9.0.0

## License

MIT
