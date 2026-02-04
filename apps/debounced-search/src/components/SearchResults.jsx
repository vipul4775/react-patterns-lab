import { Box, Typography, CircularProgress, Alert, Avatar, List, ListItem, ListItemAvatar, ListItemText, Paper } from '@mui/material'

function SearchResults({ results, loading, error, searchTerm }) {
  if (loading) {
    return (
      <Paper sx={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
        <Box sx={{ py: 6, textAlign: 'center', color: 'text.secondary' }}>
          <CircularProgress sx={{ mb: 2 }} />
          <Typography>Searching...</Typography>
        </Box>
      </Paper>
    )
  }

  if (error) {
    return (
      <Paper sx={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
        <Box sx={{ p: 4 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      </Paper>
    )
  }

  if (!searchTerm.trim()) {
    return (
      <Paper sx={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
        <Box sx={{ py: 6, textAlign: 'center', color: 'text.secondary' }}>
          <Typography variant="body1" fontSize="1.1rem">
            Start typing to search for users
          </Typography>
        </Box>
      </Paper>
    )
  }

  if (results.length === 0) {
    return (
      <Paper sx={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
        <Box sx={{ py: 6, textAlign: 'center', color: 'text.secondary' }}>
          <Typography variant="body1" fontSize="1.1rem">
            No results found for "{searchTerm}"
          </Typography>
        </Box>
      </Paper>
    )
  }

  return (
    <Paper sx={{ borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', overflow: 'hidden' }}>
      <Box sx={{ px: 3, py: 2, backgroundColor: '#f8f9fa', borderBottom: '1px solid #e9ecef' }}>
        <Typography variant="body1" fontWeight={600} color="#495057">
          Found {results.length} result{results.length !== 1 ? 's' : ''}
        </Typography>
      </Box>
      <List sx={{ maxHeight: '500px', overflowY: 'auto', p: 0 }}>
        {results.map((user) => (
          <ListItem
            key={user.id}
            sx={{
              borderBottom: '1px solid #e9ecef',
              transition: 'background-color 0.2s',
              cursor: 'pointer',
              '&:hover': {
                backgroundColor: '#f8f9fa',
              },
              '&:last-child': {
                borderBottom: 'none',
              },
            }}
          >
            <ListItemAvatar>
              <Avatar
                sx={{
                  width: 50,
                  height: 50,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography variant="h6" fontSize="1.1rem" color="#333">
                  {user.name}
                </Typography>
              }
              secondary={
                <Typography variant="body2" fontSize="0.9rem" color="#666">
                  {user.email}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  )
}

export default SearchResults
