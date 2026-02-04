import { Container, Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, IconButton } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'

function Admin() {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'inactive' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'user', status: 'active' },
  ]

  const stats = [
    { label: 'Total Users', value: '1,234', color: '#667eea' },
    { label: 'Active Users', value: '987', color: '#10b981' },
    { label: 'Inactive Users', value: '247', color: '#f59e0b' },
    { label: 'Admin Users', value: '12', color: '#dc3545' },
  ]

  return (
    <Container maxWidth="lg">
      <Paper sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)', color: 'white' }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 600 }}>
          🛡️ Admin Dashboard
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9 }}>
          Manage users, roles, and system settings
        </Typography>
      </Paper>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 3, mb: 4 }}>
        {stats.map((stat) => (
          <Paper
            key={stat.label}
            sx={{
              p: 3,
              textAlign: 'center',
              borderTop: `4px solid ${stat.color}`,
            }}
          >
            <Typography variant="h4" sx={{ mb: 1, color: stat.color, fontWeight: 700 }}>
              {stat.value}
            </Typography>
            <Typography variant="body2" sx={{ color: '#666', fontWeight: 600 }}>
              {stat.label}
            </Typography>
          </Paper>
        ))}
      </Box>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, color: '#333', fontWeight: 600 }}>
          User Management
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
                <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} sx={{ '&:hover': { backgroundColor: '#f8f9fa' } }}>
                  <TableCell>#{user.id}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={user.role}
                      size="small"
                      sx={{
                        backgroundColor: user.role === 'admin' ? '#dc3545' : '#667eea',
                        color: 'white',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={user.status}
                      size="small"
                      sx={{
                        backgroundColor: user.status === 'active' ? '#d4edda' : '#f8d7da',
                        color: user.status === 'active' ? '#155724' : '#721c24',
                        fontWeight: 600,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton size="small" sx={{ color: '#667eea' }}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" sx={{ color: '#dc3545' }}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  )
}

export default Admin
