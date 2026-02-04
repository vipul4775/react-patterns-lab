import { memo } from 'react'
import { Paper, Typography, Chip, Box } from '@mui/material'

const Task = memo(({ task, index, onDragStart, onDragEnd }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/html', e.currentTarget)
    onDragStart(task.id)
  }

  const handleDragEnd = () => {
    onDragEnd()
  }

  const priorityColors = {
    high: { bg: '#fee2e2', color: '#dc2626', border: '#fca5a5' },
    medium: { bg: '#fef3c7', color: '#d97706', border: '#fcd34d' },
    low: { bg: '#dcfce7', color: '#16a34a', border: '#86efac' },
  }

  const colors = priorityColors[task.priority] || priorityColors.medium

  return (
    <Paper
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      sx={{
        p: 2,
        cursor: 'grab',
        backgroundColor: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        transition: 'all 0.2s',
        '&:hover': {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          transform: 'translateY(-2px)',
        },
        '&:active': {
          cursor: 'grabbing',
          opacity: 0.8,
        },
      }}
    >
      <Typography
        sx={{
          color: '#333',
          fontSize: '0.95rem',
          lineHeight: 1.6,
          mb: 1.5,
        }}
      >
        {task.content}
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Chip
          label={task.priority}
          size="small"
          sx={{
            backgroundColor: colors.bg,
            color: colors.color,
            border: `1px solid ${colors.border}`,
            fontWeight: 600,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            height: 24,
          }}
        />
      </Box>
    </Paper>
  )
})

Task.displayName = 'Task'

export default Task
