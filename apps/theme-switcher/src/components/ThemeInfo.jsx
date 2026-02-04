import { Box, Typography, Button } from '@mui/material'
import { useTheme } from '../context/ThemeContext'

function ThemeInfo() {
  const { theme, systemTheme, resetToSystem } = useTheme()

  const isUsingSystemTheme = !localStorage.getItem('theme')

  const infoRows = [
    { label: 'Current Theme', value: theme },
    { label: 'System Preference', value: systemTheme },
    { label: 'Using System', value: isUsingSystemTheme ? 'Yes' : 'No' },
    { label: 'Persisted', value: localStorage.getItem('theme') ? 'Yes' : 'No' },
  ]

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
        Theme Information
      </Typography>
      
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
        {infoRows.map((row) => (
          <Box
            key={row.label}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              p: 1.5,
              backgroundColor: 'var(--color-background)',
              borderRadius: '8px',
              border: `1px solid var(--color-border)`,
            }}
          >
            <Typography sx={{ fontWeight: 600, color: 'var(--color-textSecondary)', fontSize: '0.9rem' }}>
              {row.label}:
            </Typography>
            <Typography
              sx={{
                color: 'var(--color-text)',
                fontWeight: 600,
                textTransform: 'capitalize',
                fontSize: '0.9rem',
              }}
            >
              {row.value}
            </Typography>
          </Box>
        ))}
      </Box>

      {!isUsingSystemTheme && (
        <Button
          fullWidth
          variant="outlined"
          onClick={resetToSystem}
          sx={{
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
            '&:hover': {
              borderColor: 'var(--color-primary)',
              backgroundColor: 'var(--color-background)',
            },
          }}
        >
          Reset to System Theme
        </Button>
      )}
    </Box>
  )
}

export default ThemeInfo
