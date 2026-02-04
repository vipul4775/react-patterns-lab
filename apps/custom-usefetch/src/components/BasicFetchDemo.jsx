import { Box, Paper, Typography, Button, CircularProgress, Alert } from '@mui/material'
import RefreshIcon from '@mui/icons-material/Refresh'
import { useFetch } from '../hooks/useFetch'

function BasicFetchDemo() {
  const { data, loading, error, refetch } = useFetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=5'
  )

  return (
    <Paper sx={{ p: 3, borderRadius: '12px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ color: '#333', fontWeight: 600 }}>
          Basic Fetch
        </Typography>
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
          Refetch
        </Button>
      </Box>
      
      <Box>
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4 }}>
            <CircularProgress />
            <Typography sx={{ ml: 2, color: '#666' }}>Loading posts...</Typography>
          </Box>
        )}
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Error: {error}
          </Alert>
        )}
        
        {data && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {data.map(post => (
              <Paper
                key={post.id}
                sx={{
                  p: 2,
                  backgroundColor: '#f8f9fa',
                  border: '1px solid #e9ecef',
                }}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#333', mb: 1 }}>
                  {post.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  {post.body.substring(0, 100)}...
                </Typography>
              </Paper>
            ))}
          </Box>
        )}
      </Box>
    </Paper>
  )
}

export default BasicFetchDemo
