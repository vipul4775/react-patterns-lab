import { Box, Container, Typography, Chip } from '@mui/material'
import RegistrationForm from './components/RegistrationForm'
import ContactForm from './components/ContactForm'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', py: 4, px: 2 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', color: 'white', mb: 6 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 2, fontSize: '2.5rem' }}>
            📝 Form Validation
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: '1.1rem', opacity: 0.9 }}>
            Controlled Inputs, Custom Validation, Performance & Reusable Fields
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: 4,
            mb: 6,
            flexWrap: 'wrap',
          }}
        >
          {[
            { icon: '🎯', label: 'Controlled Inputs' },
            { icon: '✅', label: 'Custom Validation' },
            { icon: '⚡', label: 'Performance' },
            { icon: '🔄', label: 'Reusable Fields' },
          ].map((feature) => (
            <Chip
              key={feature.label}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span style={{ fontSize: '1.5rem' }}>{feature.icon}</span>
                  <span>{feature.label}</span>
                </Box>
              }
              sx={{
                py: 1.5,
                px: 3,
                backgroundColor: 'white',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                fontWeight: 600,
                color: '#333',
                fontSize: '1rem',
                height: 'auto',
              }}
            />
          ))}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
            gap: 4,
            '@media (max-width: 768px)': {
              gridTemplateColumns: '1fr',
            },
          }}
        >
          <RegistrationForm />
          <ContactForm />
        </Box>
      </Container>
    </Box>
  )
}

export default App
