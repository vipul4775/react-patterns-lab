import { memo } from 'react'
import { FormControl, InputLabel, Select, MenuItem, FormHelperText, Box } from '@mui/material'

const SelectField = memo(({ 
  label, 
  name, 
  value, 
  error, 
  touched,
  onChange, 
  onBlur,
  disabled,
  required,
  options = [],
  placeholder = 'Select an option',
  ...props 
}) => {
  const showError = touched && error

  return (
    <Box sx={{ mb: 3 }}>
      <FormControl fullWidth error={showError} required={required}>
        <InputLabel id={`${name}-label`}>{label}</InputLabel>
        <Select
          labelId={`${name}-label`}
          id={name}
          name={name}
          value={value || ''}
          onChange={(e) => onChange(name, e.target.value)}
          onBlur={() => onBlur(name)}
          disabled={disabled}
          label={label}
          sx={{
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#667eea',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#667eea',
            },
          }}
          {...props}
        >
          <MenuItem value="">
            <em>{placeholder}</em>
          </MenuItem>
          {options.map(option => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
        {showError && <FormHelperText>{error}</FormHelperText>}
      </FormControl>
    </Box>
  )
})

SelectField.displayName = 'SelectField'

export default SelectField
