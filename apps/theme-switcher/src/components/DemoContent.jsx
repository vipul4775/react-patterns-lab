import { Box, Typography, Button, TextField, Select, MenuItem, Alert, Card, CardContent } from '@mui/material'

function DemoContent() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <Box
        sx={{
          backgroundColor: 'var(--color-surface)',
          p: 4,
          borderRadius: '16px',
          boxShadow: `0 10px 30px var(--color-shadow)`,
          border: `1px solid var(--color-border)`,
        }}
      >
        <Typography variant="h5" sx={{ mb: 3, color: 'var(--color-text)' }}>
          Typography
        </Typography>
        <Typography variant="h3" sx={{ mb: 2, color: 'var(--color-text)' }}>
          Heading 1
        </Typography>
        <Typography variant="h4" sx={{ mb: 2, color: 'var(--color-text)' }}>
          Heading 2
        </Typography>
        <Typography variant="h5" sx={{ mb: 2, color: 'var(--color-text)' }}>
          Heading 3
        </Typography>
        <Typography sx={{ color: 'var(--color-textSecondary)', lineHeight: 1.8 }}>
          This is a paragraph with <strong>bold text</strong> and <em>italic text</em>.
          The theme system uses CSS variables to dynamically update colors across all components.
        </Typography>
      </Box>

      <Box
        sx={{
          backgroundColor: 'var(--color-surface)',
          p: 4,
          borderRadius: '16px',
          boxShadow: `0 10px 30px var(--color-shadow)`,
          border: `1px solid var(--color-border)`,
        }}
      >
        <Typography variant="h5" sx={{ mb: 3, color: 'var(--color-text)' }}>
          Buttons
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <Button variant="contained" sx={{ backgroundColor: 'var(--color-primary)' }}>
            Primary
          </Button>
          <Button variant="outlined" sx={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}>
            Secondary
          </Button>
          <Button variant="contained" sx={{ backgroundColor: 'var(--color-success)' }}>
            Success
          </Button>
          <Button variant="contained" sx={{ backgroundColor: 'var(--color-warning)', color: '#333' }}>
            Warning
          </Button>
          <Button variant="contained" sx={{ backgroundColor: 'var(--color-error)' }}>
            Error
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: 'var(--color-surface)',
          p: 4,
          borderRadius: '16px',
          boxShadow: `0 10px 30px var(--color-shadow)`,
          border: `1px solid var(--color-border)`,
        }}
      >
        <Typography variant="h5" sx={{ mb: 3, color: 'var(--color-text)' }}>
          Cards
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 3 }}>
          {[
            { icon: '📊', title: 'Analytics', description: 'Track your metrics and performance' },
            { icon: '🎨', title: 'Design', description: 'Beautiful and responsive layouts' },
            { icon: '⚡', title: 'Performance', description: 'Optimized for speed and efficiency' },
          ].map((card) => (
            <Card
              key={card.title}
              sx={{
                backgroundColor: 'var(--color-background)',
                border: `1px solid var(--color-border)`,
                textAlign: 'center',
              }}
            >
              <CardContent>
                <Typography sx={{ fontSize: '3rem', mb: 1 }}>{card.icon}</Typography>
                <Typography variant="h6" sx={{ mb: 1, color: 'var(--color-text)' }}>
                  {card.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'var(--color-textSecondary)' }}>
                  {card.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: 'var(--color-surface)',
          p: 4,
          borderRadius: '16px',
          boxShadow: `0 10px 30px var(--color-shadow)`,
          border: `1px solid var(--color-border)`,
        }}
      >
        <Typography variant="h5" sx={{ mb: 3, color: 'var(--color-text)' }}>
          Form Elements
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            fullWidth
            label="Text Input"
            placeholder="Enter text..."
            sx={{
              '& .MuiOutlinedInput-root': {
                color: 'var(--color-text)',
                '& fieldset': {
                  borderColor: 'var(--color-border)',
                },
                '&:hover fieldset': {
                  borderColor: 'var(--color-primary)',
                },
              },
              '& .MuiInputLabel-root': {
                color: 'var(--color-textSecondary)',
              },
            }}
          />
          <Select
            fullWidth
            defaultValue="1"
            sx={{
              color: 'var(--color-text)',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'var(--color-border)',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: 'var(--color-primary)',
              },
            }}
          >
            <MenuItem value="1">Option 1</MenuItem>
            <MenuItem value="2">Option 2</MenuItem>
            <MenuItem value="3">Option 3</MenuItem>
          </Select>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Textarea"
            placeholder="Enter message..."
            sx={{
              '& .MuiOutlinedInput-root': {
                color: 'var(--color-text)',
                '& fieldset': {
                  borderColor: 'var(--color-border)',
                },
                '&:hover fieldset': {
                  borderColor: 'var(--color-primary)',
                },
              },
              '& .MuiInputLabel-root': {
                color: 'var(--color-textSecondary)',
              },
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: 'var(--color-surface)',
          p: 4,
          borderRadius: '16px',
          boxShadow: `0 10px 30px var(--color-shadow)`,
          border: `1px solid var(--color-border)`,
        }}
      >
        <Typography variant="h5" sx={{ mb: 3, color: 'var(--color-text)' }}>
          Alerts
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Alert severity="success" sx={{ backgroundColor: 'var(--color-success)', color: 'white' }}>
            ✅ Success! Your changes have been saved.
          </Alert>
          <Alert severity="warning" sx={{ backgroundColor: 'var(--color-warning)', color: '#333' }}>
            ⚠️ Warning! Please review your input.
          </Alert>
          <Alert severity="error" sx={{ backgroundColor: 'var(--color-error)', color: 'white' }}>
            ❌ Error! Something went wrong.
          </Alert>
        </Box>
      </Box>
    </Box>
  )
}

export default DemoContent
