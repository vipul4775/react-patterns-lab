import { useState } from 'react'
import { Box, Paper, Typography, Button, TextField, CircularProgress, Alert, Avatar } from '@mui/material'
import DownloadIcon from '@mui/icons-material/Download'
import { useLazyFetch } from '../hooks/useLazyFetch'

function LazyFetchDemo() {
  const [searchTerm, setSearchTerm] = useState('')
  
  const { data, loading, error, execute } = useLazyFetch(
    'https://jsonplaceholder.typicode.com/users'
  )

  const handleSearch = () => {
    execute()
  }

  const filteredData = data?.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <Paper sx={{ p: 3, borderRadius: '12px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
      <Typography variant="h6" sx={{ color: '#333', fontWeight: 600, mb: 3 }}>
        Lazy Fetch (Manual Trigger)
      </Typography>
      
      <Box>
        <Typography variant="body2" sx={{ mb: 2, color: '#666' }}>
          Click "Load Users" to fetch data manually
        </Typography>
        <Button
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} sx={{ color: 'white' }} /> : <DownloadIcon />}
          onClick={handleSearch}
          disabled={loading}
          sx={{
            mb: 3,
            backgroundColor: '#667eea',
            '&:hover': {
              backgroundColor: '#5568d3',
            },
          }}
        >
          {loading ? 'Loading...' : 'Load Users'}
        </Button>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Error: {error}
          </Alert>
        )}
        
        {data && (
          <>
            <TextField
              fullWidth
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ mb: 3 }}
            />

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {filteredData?.map(user => (
                <Paper
                  key={user.id}
                  sx={{
                    p: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    backgroundColor: '#f8f9fa',
                    border: '1px solid #e9ecef',
                  }}
                >
                  <Avatar
                    sx={{
                      width: 50,
                      height: 50,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {user.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#333' }}>
                      {user.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#667eea' }}>
                      {user.email}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.875rem' }}>
                      {user.company.name}
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
          </>
        )}
      </Box>
    </Paper>
  )
}

export default LazyFetchDemo
