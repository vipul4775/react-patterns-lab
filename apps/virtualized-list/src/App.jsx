import { Box, Container, Typography, Chip } from '@mui/material'
import ComparisonDemo from './components/ComparisonDemo'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', py: 4, px: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', color: 'white', mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 1, fontSize: '2.5rem' }}>
            Virtualized List
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: '1.1rem', opacity: 0.9 }}>
            Demonstrating Rendering Optimization, Windowing & Memoization
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
          {[
            { icon: '⚡', label: 'Windowing' },
            { icon: '🎯', label: 'Only Visible Items' },
            { icon: '💾', label: 'Memoization' },
            { icon: '🚀', label: '10,000+ Items' },
            { icon: '📊', label: 'Constant Memory' },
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

        <ComparisonDemo />

        <Box sx={{ mt: 6, backgroundColor: 'white', p: 4, borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
          <Typography variant="h5" component="h2" sx={{ mb: 3, color: '#333' }}>
            Key Concepts
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3 }}>
            {[
              {
                icon: '🪟',
                title: 'Windowing',
                description: 'Only render items visible in the viewport plus a small overscan buffer. This dramatically reduces the number of DOM nodes.',
              },
              {
                icon: '📐',
                title: 'Virtual Scrolling',
                description: 'Create a container with the full height of all items, but only render visible ones. Use transforms to position them correctly.',
              },
              {
                icon: '💾',
                title: 'Memoization',
                description: 'Use React.memo and useMemo to prevent unnecessary re-renders. Calculate visible range only when scroll position changes.',
              },
              {
                icon: '🎯',
                title: 'Overscan',
                description: 'Render a few extra items above and below the viewport to prevent blank spaces during fast scrolling.',
              },
            ].map((concept) => (
              <Box
                key={concept.title}
                sx={{
                  p: 3,
                  backgroundColor: '#f8f9fa',
                  borderRadius: '12px',
                  textAlign: 'center',
                }}
              >
                <Typography sx={{ fontSize: '2.5rem', mb: 1 }}>{concept.icon}</Typography>
                <Typography variant="h6" sx={{ mb: 1, color: '#333', fontSize: '1.1rem' }}>
                  {concept.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                  {concept.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default App
