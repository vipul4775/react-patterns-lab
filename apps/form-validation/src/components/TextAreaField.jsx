import { memo } from 'react'
import { TextField, Box } from '@mui/material'

const TextAreaField = memo(({ 
  label, 
  name, 
  value, 
  error, 
  touched,
  onChange, 
  onBlur,
  placeholder,
  disabled,
  required,
  rows = 4,
  ...props 
}) => {
  const showError = touched && error

  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        multiline
        rows={rows}
        id={name}
        name={name}
        label={label}
        value={value || ''}
        onChange={(e) => onChange(name, e.target.value)}
        onBlur={() => onBlur(name)}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        error={showError}
        helperText={showError ? error : ''}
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
        {...props}
      />
    </Box>
  )
})

TextAreaField.displayName = 'TextAreaField'

export default TextAreaField
