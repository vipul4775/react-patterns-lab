import { Box, Container, Typography, Chip } from '@mui/material'
import { ThemeProvider } from './context/ThemeContext'
import ThemeSwitcher from './components/ThemeSwitcher'
import ThemeInfo from './components/ThemeInfo'
import DemoContent from './components/DemoContent'

function AppContent() {
  return (
    <Box sx={{ minHeight: '100vh', py: 4, px: 2, backgroundColor: 'var(--color-background)', transition: 'background-color 0.3s' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 1, fontSize: '2.5rem', color: 'var(--color-text)' }}>
            🎨 Theme Switcher
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: '1.1rem', color: 'var(--color-textSecondary)' }}>
            Context API, CSS Variables, Persistence & System Detection
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
          {[
            { icon: '🎯', label: 'Context API' },
            { icon: '🎨', label: 'CSS Variables' },
            { icon: '💾', label: 'LocalStorage' },
            { icon: '🖥️', label: 'System Detection' },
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
                backgroundColor: 'var(--color-surface)',
                boxShadow: `0 4px 12px var(--color-shadow)`,
                fontWeight: 600,
                color: 'var(--color-text)',
                height: 'auto',
                border: `1px solid var(--color-border)`,
              }}
            />
          ))}
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 3, mb: 4 }}>
          <ThemeSwitcher />
          <ThemeInfo />
        </Box>

        <DemoContent />
      </Container>
    </Box>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
