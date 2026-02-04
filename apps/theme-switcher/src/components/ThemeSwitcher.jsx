import { Box, Typography, Button, Chip } from '@mui/material'
import { useTheme } from '../context/ThemeContext'

function ThemeSwitcher() {
  const { theme, themes, changeTheme, systemTheme } = useTheme()

  const themeIcons = {
    light: '☀️',
    dark: '🌙',
    blue: '🌊',
    purple: '🔮'
  }

  const themeLabels = {
    light: 'Light',
    dark: 'Dark',
    blue: 'Ocean',
    purple: 'Purple'
  }

  return (
    <Box
      sx={{
        backgroundColor: 'var(--color-surface)',
        p: 3,
        borderRadius: '16px',
        boxShadow: `0 10px 30px var(--color-shadow)`,
        border: `1px solid var(--color-border)`,
      }}
    >
      <Typography variant="h6" sx={{ mb: 3, color: 'var(--color-text)' }}>
        Choose Theme
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
        {themes.map(themeName => (
          <Button
            key={themeName}
            onClick={() => changeTheme(themeName)}
            variant={theme === themeName ? 'contained' : 'outlined'}
            sx={{
              p: 2,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              backgroundColor: theme === themeName ? 'var(--color-primary)' : 'transparent',
              color: theme === themeName ? 'white' : 'var(--color-text)',
              borderColor: 'var(--color-border)',
              '&:hover': {
                backgroundColor: theme === themeName ? 'var(--color-secondary)' : 'var(--color-surface)',
                borderColor: 'var(--color-primary)',
              },
              position: 'relative',
            }}
          >
            <Typography sx={{ fontSize: '2rem' }}>{themeIcons[themeName]}</Typography>
            <Typography sx={{ fontWeight: 600 }}>{themeLabels[themeName]}</Typography>
            {systemTheme === themeName && (
              <Chip
                label="System"
                size="small"
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  height: 20,
                  fontSize: '0.7rem',
                  backgroundColor: 'var(--color-success)',
                  color: 'white',
                }}
              />
            )}
          </Button>
        ))}
      </Box>
    </Box>
  )
}

export default ThemeSwitcher
