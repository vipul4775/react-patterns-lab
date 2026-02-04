import { useState } from 'react'
import { Box, Container, Typography, Button, Paper, Chip } from '@mui/material'
import { useModal } from './context/ModalContext'
import Modal from './components/Modal'
import ConfirmDialog from './components/ConfirmDialog'
import FormModal from './components/FormModal'
import NestedModal from './components/NestedModal'

function App() {
  const { openModal, closeModal } = useModal()
  const [submissions, setSubmissions] = useState([])

  const handleBasicModal = () => {
    openModal('basic')
  }

  const handleConfirmDialog = () => {
    openModal('confirm')
  }

  const handleFormModal = () => {
    openModal('form')
  }

  const handleNestedModal = () => {
    openModal('nested')
  }

  const handleFormSubmit = (data) => {
    setSubmissions([...submissions, { ...data, id: Date.now() }])
  }

  const handleDeleteSubmission = (id) => {
    setSubmissions(submissions.filter(s => s.id !== id))
  }

  return (
    <Box sx={{ minHeight: '100vh', py: 4, px: 2, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', color: 'white', mb: 4 }}>
          <Typography variant="h3" component="h1" sx={{ mb: 1, fontSize: '2.5rem' }}>
            Modal / Dialog System
          </Typography>
          <Typography variant="subtitle1" sx={{ fontSize: '1.1rem', opacity: 0.9 }}>
            Portals, Context API, Accessibility & Keyboard Handling
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
          {[
            { icon: '🚪', label: 'Portals' },
            { icon: '🎯', label: 'Context API' },
            { icon: '♿', label: 'Accessibility' },
            { icon: '⌨️', label: 'Keyboard' },
          ].map((feature) => (
            <Chip
              key={feature.label}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <span style={{ fontSize: '1.25rem' }}>{feature.icon}</span>
                  <span>{feature.label}</span>
                </Box>
              }
              sx={{
                py: 1.5,
                px: 2,
                backgroundColor: 'white',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                fontWeight: 600,
                color: '#333',
                height: 'auto',
              }}
            />
          ))}
        </Box>

        <Paper sx={{ p: 4, mb: 4, borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
          <Typography variant="h5" sx={{ mb: 3, color: '#333' }}>
            Modal Examples
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }}>
            <Button
              variant="contained"
              onClick={handleBasicModal}
              sx={{ py: 2, backgroundColor: '#667eea', '&:hover': { backgroundColor: '#5568d3' } }}
            >
              Basic Modal
            </Button>
            <Button
              variant="contained"
              onClick={handleConfirmDialog}
              sx={{ py: 2, backgroundColor: '#dc3545', '&:hover': { backgroundColor: '#c82333' } }}
            >
              Confirm Dialog
            </Button>
            <Button
              variant="contained"
              onClick={handleFormModal}
              sx={{ py: 2, backgroundColor: '#28a745', '&:hover': { backgroundColor: '#218838' } }}
            >
              Form Modal
            </Button>
            <Button
              variant="contained"
              onClick={handleNestedModal}
              sx={{ py: 2, backgroundColor: '#ffc107', color: '#333', '&:hover': { backgroundColor: '#e0a800' } }}
            >
              Nested Modals
            </Button>
          </Box>
        </Paper>

        <Paper sx={{ p: 4, mb: 4, borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
          <Typography variant="h5" sx={{ mb: 3, color: '#333' }}>
            Key Features
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3 }}>
            {[
              { icon: '🚪', title: 'React Portals', desc: 'Renders outside DOM hierarchy' },
              { icon: '🎯', title: 'Focus Trap', desc: 'Keeps focus within modal' },
              { icon: '⌨️', title: 'Keyboard Nav', desc: 'ESC to close, Tab cycling' },
              { icon: '♿', title: 'ARIA Labels', desc: 'Screen reader friendly' },
              { icon: '🔒', title: 'Body Scroll Lock', desc: 'Prevents background scroll' },
              { icon: '📱', title: 'Responsive', desc: 'Works on all screen sizes' },
            ].map((feature) => (
              <Box
                key={feature.title}
                sx={{
                  p: 3,
                  backgroundColor: '#f8f9fa',
                  borderRadius: '12px',
                  textAlign: 'center',
                }}
              >
                <Typography sx={{ fontSize: '2.5rem', mb: 1 }}>{feature.icon}</Typography>
                <Typography variant="h6" sx={{ mb: 0.5, color: '#333', fontSize: '1.1rem' }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" sx={{ color: '#666' }}>
                  {feature.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Paper>

        {submissions.length > 0 && (
          <Paper sx={{ p: 4, borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)' }}>
            <Typography variant="h5" sx={{ mb: 3, color: '#333' }}>
              Form Submissions
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {submissions.map((submission) => (
                <Paper
                  key={submission.id}
                  sx={{
                    p: 3,
                    backgroundColor: '#f8f9fa',
                    borderLeft: '4px solid #667eea',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                    <Typography variant="h6" sx={{ color: '#333' }}>
                      {submission.name}
                    </Typography>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => handleDeleteSubmission(submission.id)}
                    >
                      Delete
                    </Button>
                  </Box>
                  <Typography variant="body2" sx={{ color: '#667eea', mb: 1 }}>
                    {submission.email}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    {submission.message}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Paper>
        )}

        <Modal />
        <ConfirmDialog />
        <FormModal onSubmit={handleFormSubmit} />
        <NestedModal />
      </Container>
    </Box>
  )
}

export default App
