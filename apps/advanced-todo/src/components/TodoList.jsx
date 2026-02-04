import { memo } from 'react'
import { Box, Typography } from '@mui/material'
import TodoItem from './TodoItem'

const TodoList = memo(({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <Box sx={{ py: 6, textAlign: 'center', color: '#999', fontSize: '1.1rem' }}>
        <Typography>No todos found. Add one to get started!</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ maxHeight: '500px', overflowY: 'auto' }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </Box>
  )
})

TodoList.displayName = 'TodoList'

export default TodoList
