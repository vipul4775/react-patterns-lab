import { useState, memo } from 'react'
import { Box, TextField, Select, MenuItem, Button, FormControl } from '@mui/material'

const TodoInput = memo(({ onAdd }) => {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd({ text: text.trim(), priority })
      setText('')
      setPriority('medium')
    }
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: 3,
        display: 'flex',
        gap: 1.5,
        backgroundColor: 'white',
        borderBottom: '1px solid #e9ecef',
      }}
    >
      <TextField
        fullWidth
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new todo..."
        variant="outlined"
        sx={{
          '& .MuiOutlinedInput-root': {
            '&:hover fieldset': {
              borderColor: '#667eea',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#667eea',
            },
          },
        }}
      />
      <FormControl sx={{ minWidth: 120 }}>
        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          sx={{
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#667eea',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#667eea',
            },
          }}
        >
          <MenuItem value="low">Low</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="high">High</MenuItem>
        </Select>
      </FormControl>
      <Button
        type="submit"
        variant="contained"
        sx={{
          backgroundColor: '#667eea',
          px: 3,
          '&:hover': {
            backgroundColor: '#5568d3',
          },
        }}
      >
        Add
      </Button>
    </Box>
  )
})

TodoInput.displayName = 'TodoInput'

export default TodoInput
