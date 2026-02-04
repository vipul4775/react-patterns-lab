import { Container, Box, Typography, Paper, Avatar, Button, Chip } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const { user } = useAuth()

  return (
    <Container maxWidth="md">
      <Paper sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4, pb: 3, borderBottom: '2px solid #f0f0f0' }}>
          <Avatar
            sx={{
              width: 100,
              height: 100,
              fontSize: '3rem',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              fontWeight: 700,
            }}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" sx={{ mb: 1, color: '#333', fontWeight: 600 }}>
              {user?.name}
            </Typography>
            <Typography variant="body1" sx={{ color: '#666', mb: 1 }}>
              {user?.email}
            </Typography>
            <Chip
              label={user?.role}
              sx={{
                backgroundColor: user?.role === 'admin' ? '#dc3545' : '#667eea',
                color: 'white',
                fontWeight: 600,
                textTransform: 'uppercase',
              }}
            />
          </Box>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            sx={{
              backgroundColor: '#667eea',
              '&:hover': {
                backgroundColor: '#5568d3',
              },
            }}
          >
            Edit Profile
          </Button>
        </Box>

        <Typography variant="h5" sx={{ mb: 3, color: '#333', fontWeight: 600 }}>
          Profile Information
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {[
            { label: 'Full Name', value: user?.name },
            { label: 'Email Address', value: user?.email },
            { label: 'User ID', value: `#${user?.id}` },
            { label: 'Account Type', value: user?.role },
            { label: 'Member Since', value: 'January 2024' },
            { label: 'Last Login', value: 'Today at 10:30 AM' },
          ].map((item) => (
            <Box
              key={item.label}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                backgroundColor: '#f8f9fa',
                borderRadius: '8px',
              }}
            >
              <Typography variant="body1" sx={{ color: '#666', fontWeight: 600 }}>
                {item.label}
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', fontWeight: 600 }}>
                {item.value}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: 4, p: 3, backgroundColor: '#e3f2fd', borderRadius: '8px', border: '1px solid #90caf9' }}>
          <Typography variant="h6" sx={{ mb: 1, color: '#1976d2', fontWeight: 600 }}>
            💡 Profile Tips
          </Typography>
          <Typography variant="body2" sx={{ color: '#1565c0', lineHeight: 1.8 }}>
            Keep your profile information up to date to ensure the best experience. You can edit your profile details by clicking the "Edit Profile" button above.
          </Typography>
        </Box>
      </Paper>
    </Container>
  )
}

export default Profile
