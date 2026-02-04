import { useState } from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material'
import { useModal } from '../context/ModalContext'

function NestedModal() {
  const { modals, closeModal } = useModal()
  const isOpen = modals.nested
  const [showNested, setShowNested] = useState(false)

  const handleClose = () => {
    setShowNested(false)
    closeModal('nested')
  }

  return (
    <>
      <Dialog
        open={isOpen}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '12px',
          },
        }}
      >
        <DialogTitle>Parent Modal</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2, color: '#666', lineHeight: 1.8 }}>
            This is the parent modal. You can open a nested modal from here.
          </Typography>
          <Typography sx={{ color: '#666', lineHeight: 1.8 }}>
            This demonstrates how modals can be stacked and managed properly.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button onClick={() => setShowNested(true)} variant="contained" sx={{ backgroundColor: '#667eea' }}>
            Open Nested Modal
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={showNested}
        onClose={() => setShowNested(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '12px',
          },
        }}
      >
        <DialogTitle>Nested Modal</DialogTitle>
        <DialogContent>
          <Typography sx={{ mb: 2, color: '#666', lineHeight: 1.8 }}>
            This is a nested modal! Notice how it appears on top of the parent modal.
          </Typography>
          <Typography sx={{ color: '#666', lineHeight: 1.8 }}>
            The focus trap and keyboard handling work independently for each modal.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button onClick={() => setShowNested(false)} variant="outlined" sx={{ borderColor: '#e9ecef', color: '#666' }}>
            Close Nested Modal
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default NestedModal
