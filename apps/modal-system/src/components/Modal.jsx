import { Dialog, DialogTitle, DialogContent, DialogActions, Button, IconButton, Typography, Box } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { useModal } from '../context/ModalContext'

function Modal() {
  const { modals, closeModal } = useModal()
  const isOpen = modals.basic

  return (
    <Dialog
      open={isOpen}
      onClose={() => closeModal('basic')}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '12px',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Typography variant="h6">Basic Modal</Typography>
        <IconButton onClick={() => closeModal('basic')} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ py: 2 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Welcome to the Modal System!
          </Typography>
          <Typography sx={{ mb: 2, color: '#666', lineHeight: 1.8 }}>
            This modal demonstrates several important concepts:
          </Typography>
          <Box component="ul" sx={{ pl: 3, color: '#666', lineHeight: 2 }}>
            <li>Rendered using React Portals (outside the DOM hierarchy)</li>
            <li>Focus trap keeps keyboard navigation within the modal</li>
            <li>Press ESC to close (keyboard accessibility)</li>
            <li>Click outside to close (overlay interaction)</li>
            <li>Body scroll is locked when modal is open</li>
            <li>ARIA attributes for screen readers</li>
          </Box>
          <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
            Try These Actions:
          </Typography>
          <Box component="ul" sx={{ pl: 3, color: '#666', lineHeight: 2 }}>
            <li>Press Tab to cycle through focusable elements</li>
            <li>Press ESC to close the modal</li>
            <li>Click the overlay (outside) to close</li>
            <li>Try scrolling the background (it's locked!)</li>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button onClick={() => closeModal('basic')} variant="contained" sx={{ backgroundColor: '#667eea' }}>
          Close Modal
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default Modal
