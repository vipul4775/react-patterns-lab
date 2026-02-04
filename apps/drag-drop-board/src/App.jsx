import { Box, Container, Typography, Chip, Paper } from '@mui/material'
import Board from './components/Board'

function App() {
  return (
    <Box sx={{ minHeight: '100vh', py: 4, px: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', color: 'white', mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 1, fontSize: '2.5rem' }}>
            🎯 Drag & Drop Board
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: '1.1rem', opacity: 0.9 }}>
            State Normalization, Event Handling & Performance
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
          {[
            { icon: '📊', label: 'State Normalization' },
            { icon: '🎯', label: 'Event Handling' },
            { icon: '⚡', label: 'Performance Optimized' },
            { icon: '🎨', label: 'Smooth Animations' },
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

        <Board />

        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3, mt: 4 }}>
          {[
            {
              icon: '📊',
              title: 'State Normalization',
              description: 'Data is stored in a normalized structure with separate objects for tasks and columns, referenced by IDs. This prevents deep nesting and makes updates more efficient.',
            },
            {
              icon: '🎯',
              title: 'Event Handling',
              description: 'Uses native HTML5 Drag and Drop API with proper event handlers (dragStart, dragOver, drop, dragEnd) for smooth drag and drop interactions.',
            },
            {
              icon: '⚡',
              title: 'Performance',
              description: 'Optimized with React.memo, useCallback, and useMemo to prevent unnecessary re-renders. Only affected components update when state changes.',
            },
          ].map((info) => (
            <Paper
              key={info.title}
              sx={{
                p: 3,
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              }}
            >
              <Typography sx={{ fontSize: '2rem', mb: 1 }}>{info.icon}</Typography>
              <Typography variant="h6" sx={{ mb: 1, color: '#333' }}>
                {info.title}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                {info.description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default App
