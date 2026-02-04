import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { useModal } from '../context/ModalContext'

function FormModal({ onSubmit }) {
  const { modals, closeModal } = useModal()
  const isOpen = modals.form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({ name: '', email: '', message: '' })
    closeModal('form')
  }

  return (
    <Dialog
      open={isOpen}
      onClose={() => closeModal('form')}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '12px',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        Contact Form
        <IconButton onClick={() => closeModal('form')} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 3, pt: 3 }}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            autoFocus
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            multiline
            rows={4}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0, gap: 1 }}>
          <Button onClick={() => closeModal('form')} variant="outlined" sx={{ borderColor: '#e9ecef', color: '#666' }}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" sx={{ backgroundColor: '#28a745', '&:hover': { backgroundColor: '#218838' } }}>
            Submit
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default FormModal
