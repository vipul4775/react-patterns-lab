# Authentication Flow

Production-grade authentication system with protected routes, Context API, token handling, and role-based access control.

## Problem

Authentication requires protected routes, persistent sessions, role-based access, proper logout cleanup, and redirect handling after login.

## Solution

Context API for global auth state, protected route wrapper, localStorage for token persistence, and comprehensive cleanup on logout.

## Implementation

### Auth Context

```javascript
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  
  const login = async (email, password) => {
    const { token, user } = await api.login(email, password)
    localStorage.setItem('authToken', token)
    localStorage.setItem('userData', JSON.stringify(user))
    setUser(user)
  }
  
  const logout = async () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userData')
    setUser(null)
  }
  
  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
```

Global auth state accessible anywhere without prop drilling.

### Protected Routes

```javascript
function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />
  
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  
  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
```

Redirects unauthenticated users, saves attempted location, handles role-based access.

### Design Decisions

**Token Storage**
- localStorage for persistence across sessions
- Validate token on app initialization
- Include token in API request headers

**Logout Cleanup**
```javascript
const logout = useCallback(async () => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('userData')
  setUser(null)
  setError(null)
  // Optional: Invalidate token on server
}, [])
```

Complete cleanup prevents stale state and security issues.

**Redirect After Login**
```javascript
const location = useLocation()
const from = location.state?.from?.pathname || '/dashboard'

// After successful login
navigate(from, { replace: true })
```

Returns user to originally requested page.

## Security

**Token Storage**
- localStorage vulnerable to XSS
- Production: Use httpOnly cookies
- Implement CSRF protection
- Use secure flag in production

**Token Lifecycle**
- Short-lived access tokens (15 min)
- Long-lived refresh tokens (7 days)
- Token rotation on refresh
- Blacklist for invalidation

**API Security**
- HTTPS only
- Validate tokens on every request
- Rate limiting
- Request signing

## Performance

- Context optimization with useMemo
- Loading state prevents flash of login page
- Efficient token validation
- Minimal re-renders

## Trade-offs

**localStorage**
- Pros: Simple, persistent, no backend needed
- Cons: XSS vulnerable, 5-10MB limit, synchronous

**Context API**
- Pros: Global state, no prop drilling
- Cons: Re-render considerations, testing setup

**Protected Routes**
- Pros: Declarative, reusable
- Cons: Wrapper complexity, testing

## Scalability

For production:
- Token refresh mechanism
- Auto logout on expiry
- Remember me functionality
- Multi-tab logout sync
- Session management

## Running

```bash
npm run dev
```

Demo accounts:
- Admin: admin@example.com / admin123
- User: user@example.com / user123

## Tech

React 19, React Router 6, Material-UI, Context API, localStorage
