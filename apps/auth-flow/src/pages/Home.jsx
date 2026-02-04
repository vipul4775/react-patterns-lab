import { Link } from 'react-router-dom'
import { Box, Container, Typography, Button, Paper } from '@mui/material'
import { useAuth } from '../context/AuthContext'

function Home() {
  const { user } = useAuth()

  const features = [
    { icon: '🔒', title: 'Protected Routes', description: 'Routes that require authentication and authorization' },
    { icon: '🎯', title: 'Context API', description: 'Global auth state management with React Context' },
    { icon: '🎫', title: 'Token Handling', description: 'JWT-style token storage and validation' },
    { icon: '🧹', title: 'Logout Cleanup', description: 'Proper cleanup of auth state and storage' },
    { icon: '👤', title: 'User Roles', description: 'Role-based access control (Admin/User)' },
    { icon: '🔄', title: 'Persistent Sessions', description: 'Sessions persist across page refreshes' },
  ]

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          px: 2,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '16px',
          color: 'white',
          mb: 6,
        }}
      >
        <Typography variant="h3" component="h1" sx={{ mb: 2, fontWeight: 700 }}>
          🔐 Authentication Flow Demo
        </Typography>
        <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
          A complete authentication system with protected routes, context API, and token handling
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <Button
              component={Link}
              to="/dashboard"
              variant="contained"
              size="large"
              sx={{
                backgroundColor: 'white',
                color: '#667eea',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                '&:hover': {
                  backgroundColor: '#f0f0f0',
                },
              }}
            >
              Go to Dashboard
            </Button>
          ) : (
            <>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: 'white',
                  color: '#667eea',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  '&:hover': {
                    backgroundColor: '#f0f0f0',
                  },
                }}
              >
                Sign In
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 4, textAlign: 'center', color: '#333', fontWeight: 600 }}>
          Features
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
          {features.map((feature) => (
            <Paper
              key={feature.title}
              sx={{
                p: 3,
                textAlign: 'center',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                },
              }}
            >
              <Typography sx={{ fontSize: '3rem', mb: 2 }}>{feature.icon}</Typography>
              <Typography variant="h6" sx={{ mb: 1, color: '#333', fontWeight: 600 }}>
                {feature.title}
              </Typography>
              <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                {feature.description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Box>
    </Container>
  )
}

export default Home
