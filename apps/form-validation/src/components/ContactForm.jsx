import { useState } from 'react'
import { Box, Typography, Button, Alert, Paper } from '@mui/material'
import { useForm } from '../hooks/useForm'
import { required, email, minLength, maxLength, phone } from '../utils/validators'
import FormField from './FormField'
import TextAreaField from './TextAreaField'
import SelectField from './SelectField'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
}

const validationRules = {
  name: [
    required('Name is required'),
    minLength(2, 'Name must be at least 2 characters')
  ],
  email: [
    required('Email is required'),
    email('Please enter a valid email')
  ],
  phone: [
    phone('Please enter a valid phone number')
  ],
  subject: [
    required('Please select a subject')
  ],
  message: [
    required('Message is required'),
    minLength(10, 'Message must be at least 10 characters'),
    maxLength(500, 'Message must not exceed 500 characters')
  ]
}

const subjects = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'support', label: 'Technical Support' },
  { value: 'sales', label: 'Sales' },
  { value: 'feedback', label: 'Feedback' }
]

function ContactForm() {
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
    console.log('Contact form submitted:', formValues)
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
        Contact Form
      </Typography>
      
      {submitted && (
        <Alert severity="success" sx={{ mb: 3 }}>
          ✅ Message sent successfully! We'll get back to you soon.
        </Alert>
      )}

      <Box component="form" onSubmit={handleFormSubmit}>
        <FormField
          label="Name"
          name="name"
          value={values.name}
          error={errors.name}
          touched={touched.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your name"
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
          placeholder="your.email@example.com"
          required
        />

        <FormField
          label="Phone"
          name="phone"
          type="tel"
          value={values.phone}
          error={errors.phone}
          touched={touched.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="+1 (555) 123-4567"
        />

        <SelectField
          label="Subject"
          name="subject"
          value={values.subject}
          error={errors.subject}
          touched={touched.subject}
          onChange={handleChange}
          onBlur={handleBlur}
          options={subjects}
          required
        />

        <TextAreaField
          label="Message"
          name="message"
          value={values.message}
          error={errors.message}
          touched={touched.touched}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your message..."
          rows={5}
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
            {isSubmitting ? 'Sending...' : 'Send Message'}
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
    </Paper>
  )
}

export default ContactForm
