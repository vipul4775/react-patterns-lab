import { useState } from 'react'
import { Box, Typography, Button, Alert, Paper } from '@mui/material'
import { useForm } from '../hooks/useForm'
import { required, email, minLength, matches, pattern } from '../utils/validators'
import FormField from './FormField'
import SelectField from './SelectField'
import CheckboxField from './CheckboxField'

const initialValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  country: '',
  agreeToTerms: false
}

const validationRules = {
  username: [
    required('Username is required'),
    minLength(3, 'Username must be at least 3 characters'),
    pattern(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores')
  ],
  email: [
    required('Email is required'),
    email('Please enter a valid email address')
  ],
  password: [
    required('Password is required'),
    minLength(8, 'Password must be at least 8 characters'),
    pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain uppercase, lowercase, and number')
  ],
  confirmPassword: [
    required('Please confirm your password'),
    matches('password', 'Passwords do not match')
  ],
  country: [
    required('Please select a country')
  ],
  agreeToTerms: [
    (value) => value ? null : 'You must agree to the terms'
  ]
}

const countries = [
  { value: 'us', label: 'United States' },
  { value: 'uk', label: 'United Kingdom' },
  { value: 'ca', label: 'Canada' },
  { value: 'au', label: 'Australia' },
  { value: 'de', label: 'Germany' },
  { value: 'fr', label: 'France' }
]

function RegistrationForm() {
  const [submitted, setSubmitted] = useState(null)

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm
  } = useForm(initialValues, validationRules)

  const onSubmit = async (formValues) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Form submitted:', formValues)
    setSubmitted(formValues)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    handleSubmit(onSubmit)
  }

  const handleReset = () => {
    resetForm()
    setSubmitted(null)
  }

  return (
    <Paper sx={{ p: 4, borderRadius: '12px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)', backgroundColor: 'white' }}>
      <Typography variant="h5" sx={{ mb: 3, color: '#333', fontSize: '1.75rem' }}>
        Registration Form
      </Typography>
      
      {submitted && (
        <Alert severity="success" sx={{ mb: 3 }}>
          ✅ Registration successful! Welcome, {submitted.username}!
        </Alert>
      )}

      <Box component="form" onSubmit={handleFormSubmit}>
        <FormField
          label="Username"
          name="username"
          value={values.username}
          error={errors.username}
          touched={touched.username}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter username"
          required
        />

        <FormField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          error={errors.email}
          touched={touched.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter email"
          required
        />

        <FormField
          label="Password"
          name="password"
          type="password"
          value={values.password}
          error={errors.password}
          touched={touched.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter password"
          required
        />

        <FormField
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          touched={touched.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Confirm password"
          required
        />

        <SelectField
          label="Country"
          name="country"
          value={values.country}
          error={errors.country}
          touched={touched.country}
          onChange={handleChange}
          onBlur={handleBlur}
          options={countries}
          required
        />

        <CheckboxField
          label="I agree to the terms and conditions"
          name="agreeToTerms"
          value={values.agreeToTerms}
          error={errors.agreeToTerms}
          touched={touched.agreeToTerms}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        />

        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            fullWidth
            sx={{
              backgroundColor: '#667eea',
              py: 1.5,
              '&:hover': {
                backgroundColor: '#5568d3',
              },
            }}
          >
            {isSubmitting ? 'Submitting...' : 'Register'}
          </Button>
          <Button
            type="button"
            variant="outlined"
            onClick={handleReset}
            sx={{
              borderColor: '#e9ecef',
              color: '#495057',
              '&:hover': {
                borderColor: '#dee2e6',
                backgroundColor: '#f8f9fa',
              },
            }}
          >
            Reset
          </Button>
        </Box>
      </Box>

      {submitted && (
        <Paper sx={{ mt: 3, p: 3, backgroundColor: '#f8f9fa', border: '1px solid #e9ecef' }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#333', fontSize: '1.25rem' }}>
            Submitted Data:
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {[
              { label: 'Username', value: submitted.username },
              { label: 'Email', value: submitted.email },
              { label: 'Country', value: countries.find(c => c.value === submitted.country)?.label },
            ].map((item) => (
              <Box
                key={item.label}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  py: 1,
                  borderBottom: '1px solid #e9ecef',
                  '&:last-child': {
                    borderBottom: 'none',
                  },
                }}
              >
                <Typography sx={{ fontWeight: 600, color: '#666' }}>{item.label}:</Typography>
                <Typography sx={{ color: '#333' }}>{item.value}</Typography>
              </Box>
            ))}
          </Box>
        </Paper>
      )}
    </Paper>
  )
}

export default RegistrationForm
