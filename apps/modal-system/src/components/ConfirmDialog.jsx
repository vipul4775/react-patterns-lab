import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material'
import { useModal } from '../context/ModalContext'

function ConfirmDialog() {
  const { modals, closeModal } = useModal()
  const isOpen = modals.confirm

  const handleConfirm = () => {
    alert('Action confirmed!')
    closeModal('confirm')
  }

  return (
    <Dialog
      open={isOpen}
      onClose={() => closeModal('confirm')}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '12px',
        },
      }}
    >
      <DialogTitle>Confirm Action</DialogTitle>
      <DialogContent>
        <Typography sx={{ color: '#666', lineHeight: 1.8 }}>
          Are you sure you want to proceed with this action? This is a confirmation dialog pattern commonly used for destructive actions.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ p: 3, pt: 0, gap: 1 }}>
        <Button onClick={() => closeModal('confirm')} variant="outlined" sx={{ borderColor: '#e9ecef', color: '#666' }}>
          Cancel
        </Button>
        <Button onClick={handleConfirm} variant="contained" color="error" autoFocus>
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ConfirmDialog
