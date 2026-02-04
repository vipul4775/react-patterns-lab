/**
 * Reusable validation functions
 */

export const required = (message = 'This field is required') => (value) => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return message
  }
  return null
}

export const email = (message = 'Invalid email address') => (value) => {
  if (!value) return null
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(value)) {
    return message
  }
  return null
}

export const minLength = (min, message) => (value) => {
  if (!value) return null
  
  if (value.length < min) {
    return message || `Must be at least ${min} characters`
  }
  return null
}

export const maxLength = (max, message) => (value) => {
  if (!value) return null
  
  if (value.length > max) {
    return message || `Must be at most ${max} characters`
  }
  return null
}

export const pattern = (regex, message = 'Invalid format') => (value) => {
  if (!value) return null
  
  if (!regex.test(value)) {
    return message
  }
  return null
}

export const matches = (fieldName, message) => (value, allValues) => {
  if (!value) return null
  
  if (value !== allValues[fieldName]) {
    return message || `Must match ${fieldName}`
  }
  return null
}

export const min = (minValue, message) => (value) => {
  if (!value) return null
  
  if (Number(value) < minValue) {
    return message || `Must be at least ${minValue}`
  }
  return null
}

export const max = (maxValue, message) => (value) => {
  if (!value) return null
  
  if (Number(value) > maxValue) {
    return message || `Must be at most ${maxValue}`
  }
  return null
}

export const url = (message = 'Invalid URL') => (value) => {
  if (!value) return null
  
  try {
    new URL(value)
    return null
  } catch {
    return message
  }
}

export const phone = (message = 'Invalid phone number') => (value) => {
  if (!value) return null
  
  const phoneRegex = /^[\d\s\-\+\(\)]+$/
  if (!phoneRegex.test(value) || value.replace(/\D/g, '').length < 10) {
    return message
  }
  return null
}

export const custom = (validatorFn, message) => (value, allValues) => {
  if (!validatorFn(value, allValues)) {
    return message
  }
  return null
}
