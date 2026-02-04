import { memo } from 'react'
import { Box, Typography, Button, ButtonGroup } from '@mui/material'

const TodoFilters = memo(({ filter, onFilterChange, priorityFilter, onPriorityFilterChange }) => {
  return (
    <Box
      sx={{
        p: 3,
        backgroundColor: '#f8f9fa',
        borderBottom: '1px solid #e9ecef',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Typography sx={{ fontWeight: 600, color: '#495057', minWidth: '80px' }}>
          Status:
        </Typography>
        <ButtonGroup variant="outlined" size="small">
          <Button
            onClick={() => onFilterChange('all')}
            variant={filter === 'all' ? 'contained' : 'outlined'}
            sx={{
              backgroundColor: filter === 'all' ? '#667eea' : 'white',
              color: filter === 'all' ? 'white' : '#667eea',
              borderColor: filter === 'all' ? '#667eea' : '#dee2e6',
              '&:hover': {
                borderColor: '#667eea',
                backgroundColor: filter === 'all' ? '#5568d3' : 'rgba(102, 126, 234, 0.04)',
              },
            }}
          >
            All
          </Button>
          <Button
            onClick={() => onFilterChange('active')}
            variant={filter === 'active' ? 'contained' : 'outlined'}
            sx={{
              backgroundColor: filter === 'active' ? '#667eea' : 'white',
              color: filter === 'active' ? 'white' : '#667eea',
              borderColor: filter === 'active' ? '#667eea' : '#dee2e6',
              '&:hover': {
                borderColor: '#667eea',
                backgroundColor: filter === 'active' ? '#5568d3' : 'rgba(102, 126, 234, 0.04)',
              },
            }}
          >
            Active
          </Button>
          <Button
            onClick={() => onFilterChange('completed')}
            variant={filter === 'completed' ? 'contained' : 'outlined'}
            sx={{
              backgroundColor: filter === 'completed' ? '#667eea' : 'white',
              color: filter === 'completed' ? 'white' : '#667eea',
              borderColor: filter === 'completed' ? '#667eea' : '#dee2e6',
              '&:hover': {
                borderColor: '#667eea',
                backgroundColor: filter === 'completed' ? '#5568d3' : 'rgba(102, 126, 234, 0.04)',
              },
            }}
          >
            Completed
          </Button>
        </ButtonGroup>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Typography sx={{ fontWeight: 600, color: '#495057', minWidth: '80px' }}>
          Priority:
        </Typography>
        <ButtonGroup variant="outlined" size="small">
          <Button
            onClick={() => onPriorityFilterChange('all')}
            variant={priorityFilter === 'all' ? 'contained' : 'outlined'}
            sx={{
              backgroundColor: priorityFilter === 'all' ? '#667eea' : 'white',
              color: priorityFilter === 'all' ? 'white' : '#667eea',
              borderColor: priorityFilter === 'all' ? '#667eea' : '#dee2e6',
              '&:hover': {
                borderColor: '#667eea',
                backgroundColor: priorityFilter === 'all' ? '#5568d3' : 'rgba(102, 126, 234, 0.04)',
              },
            }}
          >
            All
          </Button>
          <Button
            onClick={() => onPriorityFilterChange('high')}
            variant={priorityFilter === 'high' ? 'contained' : 'outlined'}
            sx={{
              backgroundColor: priorityFilter === 'high' ? '#dc3545' : 'white',
              color: priorityFilter === 'high' ? 'white' : '#dc3545',
              borderColor: priorityFilter === 'high' ? '#dc3545' : '#dee2e6',
              '&:hover': {
                borderColor: '#dc3545',
                backgroundColor: priorityFilter === 'high' ? '#c82333' : 'rgba(220, 53, 69, 0.04)',
              },
            }}
          >
            High
          </Button>
          <Button
            onClick={() => onPriorityFilterChange('medium')}
            variant={priorityFilter === 'medium' ? 'contained' : 'outlined'}
            sx={{
              backgroundColor: priorityFilter === 'medium' ? '#ffc107' : 'white',
              color: priorityFilter === 'medium' ? '#333' : '#ffc107',
              borderColor: priorityFilter === 'medium' ? '#ffc107' : '#dee2e6',
              '&:hover': {
                borderColor: '#ffc107',
                backgroundColor: priorityFilter === 'medium' ? '#e0a800' : 'rgba(255, 193, 7, 0.04)',
              },
            }}
          >
            Medium
          </Button>
          <Button
            onClick={() => onPriorityFilterChange('low')}
            variant={priorityFilter === 'low' ? 'contained' : 'outlined'}
            sx={{
              backgroundColor: priorityFilter === 'low' ? '#28a745' : 'white',
              color: priorityFilter === 'low' ? 'white' : '#28a745',
              borderColor: priorityFilter === 'low' ? '#28a745' : '#dee2e6',
              '&:hover': {
                borderColor: '#28a745',
                backgroundColor: priorityFilter === 'low' ? '#218838' : 'rgba(40, 167, 69, 0.04)',
              },
            }}
          >
            Low
          </Button>
        </ButtonGroup>
      </Box>
    </Box>
  )
})

TodoFilters.displayName = 'TodoFilters'

export default TodoFilters
