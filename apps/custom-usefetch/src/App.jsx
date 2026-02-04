import { Box, Container, Typography, Chip } from '@mui/material'
import BasicFetchDemo from './components/BasicFetchDemo'
import AbortDemo from './components/AbortDemo'
import ErrorHandlingDemo from './components/ErrorHandlingDemo'
import CacheDemo from './components/CacheDemo'
import LazyFetchDemo from './components/LazyFetchDemo'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', py: 4, px: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', color: 'white', mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 1, fontSize: '2.5rem' }}>
            Custom useFetch Hook
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: '1.1rem', opacity: 0.9 }}>
            Demonstrating AbortController, Error Handling, Reusability & Dependency Management
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
          {[
            { icon: '🚫', label: 'AbortController' },
            { icon: '⚠️', label: 'Error Handling' },
            { icon: '🔄', label: 'Auto Retry' },
            { icon: '💾', label: 'Caching' },
            { icon: '🎯', label: 'Dependencies' },
            { icon: '⚡', label: 'Lazy Loading' },
          ].map((feature) => (
            <Chip
              key={feature.label}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span style={{ fontSize: '1.25rem' }}>{feature.icon}</span>
                  <span>{feature.label}</span>
                </Box>
              }
              sx={{
                py: 1.5,
                px: 2,
                backgroundColor: 'white',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                fontWeight: 600,
                color: '#333',
                height: 'auto',
              }}
            />
          ))}
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: 3 }}>
          <BasicFetchDemo />
          <AbortDemo />
          <ErrorHandlingDemo />
          <CacheDemo />
          <LazyFetchDemo />
        </Box>
      </Container>
    </Box>
  )
}

export default App
