import { Link } from 'react-router-dom'
import { Container, Box, Typography, Button, Paper } from '@mui/material'
import BlockIcon from '@mui/icons-material/Block'
import HomeIcon from '@mui/icons-material/Home'

function Unauthorized() {
  return (
    <Container maxWidth="sm">
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
          mt: 8,
        }}
      >
        <BlockIcon sx={{ fontSize: 100, color: '#dc3545', mb: 3 }} />
        <Typography variant="h3" sx={{ mb: 2, color: '#333', fontWeight: 700 }}>
          Access Denied
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, color: '#666' }}>
          You don't have permission to access this page
        </Typography>
        <Typography variant="body1" sx={{ mb: 4, color: '#666', lineHeight: 1.8 }}>
          This page requires special permissions that your account doesn't have. If you believe this is an error, please contact your administrator.
        </Typography>
        <Button
          component={Link}
          to="/"
          variant="contained"
          size="large"
          startIcon={<HomeIcon />}
          sx={{
            backgroundColor: '#667eea',
            px: 4,
            py: 1.5,
            '&:hover': {
              backgroundColor: '#5568d3',
            },
          }}
        >
          Go to Home
        </Button>
      </Paper>
    </Container>
  )
}

export default Unauthorized
