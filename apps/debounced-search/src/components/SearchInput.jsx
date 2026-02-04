import { useState, useEffect } from 'react'
import { Box, TextField, IconButton, InputAdornment } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

function SearchInput({ value, onChange, placeholder, delay = 500 }) {
  const [inputValue, setInputValue] = useState(value)

  // Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(inputValue)
    }, delay)

    return () => {
      clearTimeout(timer)
    }
  }, [inputValue, delay, onChange])

  // Sync with external value changes
  useEffect(() => {
    setInputValue(value)
  }, [value])

  return (
    <Box sx={{ mb: 4 }}>
      <TextField
        fullWidth
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder={placeholder}
        variant="outlined"
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: 'white',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            '&:hover': {
              boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
            },
            '&.Mui-focused': {
              boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
            },
            '& fieldset': {
              border: 'none',
            },
          },
          '& .MuiOutlinedInput-input': {
            padding: '1rem',
            fontSize: '1.1rem',
          },
        }}
        InputProps={{
          endAdornment: inputValue && (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setInputValue('')}
                edge="end"
                aria-label="Clear search"
                sx={{ color: '#999', '&:hover': { color: '#333' } }}
              >
                <CloseIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  )
}

export default SearchInput
