import { useState } from 'react'
import { Box, Paper, Typography, Button, ButtonGroup, CircularProgress, Alert, Chip } from '@mui/material'
import { useFetch } from '../hooks/useFetch'

function CacheDemo() {
  const [postId, setPostId] = useState(1)
  const [fetchCount, setFetchCount] = useState(0)
  
  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      cache: true,
      onSuccess: () => {
        setFetchCount(prev => prev + 1)
      }
    },
    [postId]
  )

  return (
    <Paper sx={{ p: 3, borderRadius: '12px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ color: '#333', fontWeight: 600 }}>
          Caching Demo
        </Typography>
        <Chip
          label={`API Calls: ${fetchCount}`}
          sx={{
            backgroundColor: '#667eea',
            color: 'white',
            fontWeight: 600,
          }}
        />
      </Box>
      
      <Box>
        <Typography variant="body2" sx={{ mb: 2, color: '#666' }}>
          Switch between posts - cached posts load instantly!
        </Typography>
        <ButtonGroup variant="contained" size="small" sx={{ mb: 3 }}>
          {[1, 2, 3, 4, 5].map(id => (
            <Button
              key={id}
              onClick={() => setPostId(id)}
              sx={{
                backgroundColor: postId === id ? '#667eea' : '#e9ecef',
                color: postId === id ? 'white' : '#666',
                '&:hover': {
                  backgroundColor: postId === id ? '#5568d3' : '#dee2e6',
                },
              }}
            >
              Post {id}
            </Button>
          ))}
        </ButtonGroup>

        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
            <CircularProgress />
            <Typography sx={{ ml: 2, color: '#666' }}>Loading post {postId}...</Typography>
          </Box>
        )}
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Error: {error}
          </Alert>
        )}
        
        {data && !loading && (
          <Paper sx={{ p: 3, backgroundColor: '#f8f9fa', border: '1px solid #e9ecef' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#333', mb: 2 }}>
              {data.title}
            </Typography>
            <Typography variant="body2" sx={{ color: '#666', mb: 2 }}>
              {data.body}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip label={`Post ID: ${data.id}`} size="small" />
              <Chip label={`User ID: ${data.userId}`} size="small" />
            </Box>
          </Paper>
        )}
      </Box>
    </Paper>
  )
}

export default CacheDemo
