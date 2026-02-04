import { memo } from 'react'
import { Box, Typography, Avatar, IconButton } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

const ListItem = memo(({ item, index }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        p: 2,
        gap: 2,
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
        },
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
        {item.name.charAt(0).toUpperCase()}
      </Avatar>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <Typography variant="h6" sx={{ fontSize: '1rem', color: '#333', fontWeight: 600 }}>
            {item.name}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              backgroundColor: '#e9ecef',
              color: '#666',
              px: 1,
              py: 0.25,
              borderRadius: '12px',
              fontSize: '0.75rem',
            }}
          >
            #{index}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#667eea', fontSize: '0.875rem', mb: 0.5 }}>
          {item.email}
        </Typography>
        <Typography variant="body2" sx={{ color: '#666', fontSize: '0.875rem' }}>
          {item.description}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', gap: 0.5 }}>
        <IconButton size="small" aria-label="Edit" sx={{ color: '#667eea' }}>
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" aria-label="Delete" sx={{ color: '#dc3545' }}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  )
})

ListItem.displayName = 'ListItem'

export default ListItem
