import { useState } from 'react'
import { Box, Paper, Typography, Button, ButtonGroup, CircularProgress, Alert } from '@mui/material'
import CancelIcon from '@mui/icons-material/Cancel'
import { useFetch } from '../hooks/useFetch'

function AbortDemo() {
  const [userId, setUserId] = useState(1)
  
  const { data, loading, error, abort } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${userId}/posts`,
    {},
    [userId]
  )

  const handleUserChange = (newUserId) => {
    abort()
    setUserId(newUserId)
  }

  return (
    <Paper sx={{ p: 3, borderRadius: '12px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ color: '#333', fontWeight: 600, mb: 2 }}>
          AbortController Demo
        </Typography>
        <ButtonGroup variant="contained" size="small">
          {[1, 2, 3, 4, 5].map(id => (
            <Button
              key={id}
              onClick={() => handleUserChange(id)}
              sx={{
                backgroundColor: userId === id ? '#667eea' : '#e9ecef',
                color: userId === id ? 'white' : '#666',
                '&:hover': {
                  backgroundColor: userId === id ? '#5568d3' : '#dee2e6',
                },
              }}
            >
              User {id}
            </Button>
          ))}
        </ButtonGroup>
      </Box>
      
      <Box>
        {loading && (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, py: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <CircularProgress size={24} />
              <Typography sx={{ color: '#666' }}>Loading user {userId} posts...</Typography>
            </Box>
            <Button
              variant="contained"
              color="error"
              size="small"
              startIcon={<CancelIcon />}
              onClick={abort}
            >
              Abort Request
            </Button>
          </Box>
        )}
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Error: {error}
          </Alert>
        )}
        
        {data && !loading && (
          <Box>
            <Typography variant="body2" sx={{ mb: 2, color: '#667eea', fontWeight: 600 }}>
              Found {data.length} posts for User {userId}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {data.slice(0, 3).map(post => (
                <Paper
                  key={post.id}
                  sx={{
                    p: 2,
                    backgroundColor: '#f8f9fa',
                    border: '1px solid #e9ecef',
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333', mb: 1 }}>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    {post.body.substring(0, 80)}...
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
  )
}

export default AbortDemo
