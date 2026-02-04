import { memo } from 'react'
import { TextField, Box, Typography } from '@mui/material'

const FormField = memo(({ 
  label, 
  name, 
  type = 'text',
  value, 
  error, 
  touched,
  onChange, 
  onBlur,
  placeholder,
  disabled,
  required,
  ...props 
}) => {
  const showError = touched && error

  return (
    <Box sx={{ mb: 3 }}>
      <TextField
        fullWidth
        id={name}
        name={name}
        type={type}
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

FormField.displayName = 'FormField'

export default FormField
