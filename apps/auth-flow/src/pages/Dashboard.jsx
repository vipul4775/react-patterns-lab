import { Container, Box, Typography, Paper, Chip } from '@mui/material'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user } = useAuth()

  const stats = [
    { icon: '📊', title: 'Analytics', value: '1,234', label: 'Total Views' },
    { icon: '👥', title: 'Users', value: '567', label: 'Active Users' },
    { icon: '💰', title: 'Revenue', value: '$12,345', label: 'This Month' },
    { icon: '📈', title: 'Growth', value: '+23%', label: 'vs Last Month' },
  ]

  return (
    <Container maxWidth="lg">
      <Paper sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
          Welcome back, {user?.name}! 👋
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          You're successfully logged in to your dashboard.
        </Typography>
      </Paper>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3, mb: 4 }}>
        {stats.map((stat) => (
          <Paper
            key={stat.title}
            sx={{
              p: 3,
              textAlign: 'center',
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'translateY(-4px)',
              },
            }}
          >
            <Typography sx={{ fontSize: '3rem', mb: 1 }}>{stat.icon}</Typography>
            <Typography variant="h6" sx={{ mb: 1, color: '#333' }}>
              {stat.title}
            </Typography>
            <Typography variant="h4" sx={{ mb: 0.5, color: '#667eea', fontWeight: 700 }}>
              {stat.value}
            </Typography>
            <Typography variant="body2" sx={{ color: '#666' }}>
              {stat.label}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, color: '#333', fontWeight: 600 }}>
          Your Account Information
        </Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3 }}>
          {[
            { label: 'Name', value: user?.name },
            { label: 'Email', value: user?.email },
            { label: 'Role', value: user?.role, isRole: true },
            { label: 'User ID', value: `#${user?.id}` },
          ].map((item) => (
            <Box
              key={item.label}
              sx={{
                p: 2,
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
              }}
            >
              <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
                {item.label}:
              </Typography>
              {item.isRole ? (
                <Chip
                  label={item.value}
                  sx={{
                    backgroundColor: user?.role === 'admin' ? '#dc3545' : '#667eea',
                    color: 'white',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    width: 'fit-content',
                  }}
                />
              ) : (
                <Typography variant="body1" sx={{ color: '#333', fontWeight: 600 }}>
                  {item.value}
                </Typography>
              )}
            </Box>
          ))}
        </Box>
      </Paper>
    </Container>
  )
}

export default Dashboard
