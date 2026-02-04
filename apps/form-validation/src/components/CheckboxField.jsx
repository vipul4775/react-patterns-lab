import { memo } from 'react'
import { FormControlLabel, Checkbox, FormHelperText, Box } from '@mui/material'

const CheckboxField = memo(({ 
  label, 
  name, 
  value, 
  error, 
  touched,
  onChange, 
  onBlur,
  disabled,
  required,
  ...props 
}) => {
  const showError = touched && error

  return (
    <Box sx={{ mb: 3 }}>
      <FormControlLabel
        control={
          <Checkbox
            id={name}
            name={name}
            checked={value || false}
            onChange={(e) => onChange(name, e.target.checked)}
            onBlur={() => onBlur(name)}
            disabled={disabled}
            sx={{
              color: showError ? '#d32f2f' : '#667eea',
              '&.Mui-checked': {
                color: '#667eea',
              },
            }}
            {...props}
          />
        }
        label={
          <span>
            {label}
            {required && <span style={{ color: '#d32f2f', marginLeft: 4 }}>*</span>}
          </span>
        }
      />
      {showError && (
        <FormHelperText error sx={{ ml: 0 }}>
          {error}
        </FormHelperText>
      )}
    </Box>
  )
})

CheckboxField.displayName = 'CheckboxField'

export default CheckboxField
