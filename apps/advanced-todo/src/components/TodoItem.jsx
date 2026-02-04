import { memo } from 'react'
import { Box, Checkbox, Typography, IconButton, Chip } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  const priorityColors = {
    high: { bg: '#ffe5e5', color: '#dc3545' },
    medium: { bg: '#fff3cd', color: '#856404' },
    low: { bg: '#d4edda', color: '#155724' },
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        p: 2,
        borderBottom: '1px solid #e9ecef',
        transition: 'background-color 0.2s',
        gap: 2,
        opacity: todo.completed ? 0.6 : 1,
        '&:hover': {
          backgroundColor: '#f8f9fa',
        },
      }}
    >
      <Checkbox
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        sx={{ flexShrink: 0 }}
      />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Typography
          sx={{
            fontSize: '1rem',
            color: todo.completed ? '#999' : '#333',
            textDecoration: todo.completed ? 'line-through' : 'none',
          }}
        >
          {todo.text}
        </Typography>
        <Chip
          label={todo.priority}
          size="small"
          sx={{
            backgroundColor: priorityColors[todo.priority].bg,
            color: priorityColors[todo.priority].color,
            fontWeight: 600,
            textTransform: 'uppercase',
            fontSize: '0.75rem',
          }}
        />
      </Box>
      <IconButton
        onClick={() => onDelete(todo.id)}
        aria-label="Delete todo"
        sx={{
          color: '#dc3545',
          flexShrink: 0,
          '&:hover': {
            transform: 'scale(1.2)',
          },
        }}
      >
        <CloseIcon />
      </IconButton>
    </Box>
  )
})

TodoItem.displayName = 'TodoItem'

export default TodoItem
