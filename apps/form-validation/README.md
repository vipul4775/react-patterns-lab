# Form Validation

Production-grade form validation system with controlled inputs, composable validators, and performance optimization.

## Problem

Form validation requires real-time feedback without excessive validation, reusable validation logic, controlled input state management, performance with large forms, and accessible error messaging.

## Solution

Custom useForm hook with composable validators, strategic validation timing, and memoized components.

## Implementation

### Controlled Input Pattern

```javascript
const [values, setValues] = useState({ email: '', password: '' })

const handleChange = (name, value) => {
  setValues(prev => ({ ...prev, [name]: value }))
}
```

Single source of truth for predictable state and easy validation.

### Composable Validators

```javascript
export const required = (message) => (value) => {
  return !value?.trim() ? message : null
}

export const email = (message) => (value) => {
  if (!value) return null
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(value) ? null : message
}

const validationRules = {
  email: [required('Required'), email('Invalid email')],
  password: [required('Required'), minLength(8, 'Min 8 chars')]
}
```

Reusable, testable, declarative validation configuration.

### Validation Timing

1. On blur: Mark field as touched, validate
2. On change: Validate only if touched
3. On submit: Validate all fields

Balances UX and validation coverage without aggressive first-keystroke validation.

## Performance

- React.memo prevents unnecessary re-renders
- Validation only runs when needed
- Efficient state structure
- Smooth, responsive interface

## Trade-offs

**Controlled Inputs**: Predictable but more code, re-renders on keystroke
**Validation Timing**: Good UX but delayed feedback on first interaction
**Custom Hook**: Reusable but more complex than inline validation

## Scalability

For 50+ fields: field-level subscriptions, debounced validation, async validation, form sections with independent state.

## Running

```bash
npm run dev
```

## Tech

React 19, Material-UI, Custom useForm hook, Composable validators
