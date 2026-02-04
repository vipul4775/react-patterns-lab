import { memo } from 'react'
import { Box, Typography, Paper } from '@mui/material'
import Task from './Task'

const Column = memo(({ 
  column, 
  tasks, 
  onDragStart, 
  onDragEnd, 
  onDragOver, 
  onDrop,
  isDraggingOver 
}) => {
  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    onDragOver(column.id)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    onDrop(column.id)
  }

  const columnColors = {
    'column-1': '#3b82f6',
    'column-2': '#f59e0b',
    'column-3': '#10b981',
  }

  return (
    <Paper
      sx={{
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        overflow: 'hidden',
        border: '2px solid',
        borderColor: isDraggingOver ? columnColors[column.id] : 'transparent',
        transition: 'border-color 0.2s',
      }}
    >
      <Box
        sx={{
          p: 2,
          backgroundColor: columnColors[column.id],
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
          {column.title}
        </Typography>
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            borderRadius: '12px',
            px: 1.5,
            py: 0.5,
            fontWeight: 600,
          }}
        >
          {tasks.length}
        </Box>
      </Box>
      <Box
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        sx={{
          p: 2,
          minHeight: 400,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          backgroundColor: isDraggingOver ? 'rgba(102, 126, 234, 0.05)' : 'transparent',
          transition: 'background-color 0.2s',
        }}
      >
        {tasks.length === 0 ? (
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#999',
              fontSize: '0.9rem',
              fontStyle: 'italic',
              border: '2px dashed #ddd',
              borderRadius: '8px',
              p: 3,
            }}
          >
            Drop tasks here
          </Box>
        ) : (
          tasks.map((task, index) => (
            <Task
              key={task.id}
              task={task}
              index={index}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          ))
        )}
      </Box>
    </Paper>
  )
})

Column.displayName = 'Column'

export default Column
