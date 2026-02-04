import { useState } from 'react'
import { Box, Paper, Typography, Button, ButtonGroup, CircularProgress, Alert } from '@mui/material'
import RefreshIcon from '@mui/icons-material/Refresh'
import { useFetch } from '../hooks/useFetch'

function ErrorHandlingDemo() {
  const [endpoint, setEndpoint] = useState('valid')
  
  const url = endpoint === 'valid' 
    ? 'https://jsonplaceholder.typicode.com/users/1'
    : 'https://jsonplaceholder.typicode.com/invalid-endpoint-404'

  const { data, loading, error, refetch } = useFetch(
    url,
    {
      retries: 2,
      retryDelay: 1000,
      onError: (err) => {
        console.error('Custom error handler:', err)
      },
      onSuccess: (data) => {
        console.log('Custom success handler:', data)
      }
    },
    [endpoint]
  )

  return (
    <Paper sx={{ p: 3, borderRadius: '12px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ color: '#333', fontWeight: 600, mb: 2 }}>
          Error Handling & Retry
        </Typography>
        <ButtonGroup variant="contained" size="small">
          <Button
            onClick={() => setEndpoint('valid')}
            sx={{
              backgroundColor: endpoint === 'valid' ? '#28a745' : '#e9ecef',
              color: endpoint === 'valid' ? 'white' : '#666',
              '&:hover': {
                backgroundColor: endpoint === 'valid' ? '#218838' : '#dee2e6',
              },
            }}
          >
            Valid Endpoint
          </Button>
          <Button
            onClick={() => setEndpoint('invalid')}
            sx={{
              backgroundColor: endpoint === 'invalid' ? '#dc3545' : '#e9ecef',
              color: endpoint === 'invalid' ? 'white' : '#666',
              '&:hover': {
                backgroundColor: endpoint === 'invalid' ? '#c82333' : '#dee2e6',
              },
            }}
          >
            Invalid Endpoint
          </Button>
        </ButtonGroup>
      </Box>
      
      <Box>
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
            <CircularProgress />
            <Typography sx={{ ml: 2, color: '#666' }}>Loading... (with 2 retries)</Typography>
          </Box>
        )}
        
        {error && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Alert severity="error">
              ❌ {error}
            </Alert>
            <Button
              variant="contained"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={refetch}
              sx={{
                backgroundColor: '#667eea',
                '&:hover': {
                  backgroundColor: '#5568d3',
                },
              }}
            >
              Retry
            </Button>
          </Box>
        )}
        
        {data && !loading && (
          <Paper sx={{ p: 3, backgroundColor: '#d4edda', border: '1px solid #c3e6cb' }}>
            <Typography variant="h6" sx={{ color: '#155724', mb: 2 }}>
              ✅ Success!
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="body2" sx={{ color: '#155724' }}>
                <strong>Name:</strong> {data.name}
              </Typography>
              <Typography variant="body2" sx={{ color: '#155724' }}>
                <strong>Email:</strong> {data.email}
              </Typography>
              <Typography variant="body2" sx={{ color: '#155724' }}>
                <strong>Company:</strong> {data.company?.name}
              </Typography>
            </Box>
          </Paper>
        )}
      </Box>
    </Paper>
  )
}

export default ErrorHandlingDemo
