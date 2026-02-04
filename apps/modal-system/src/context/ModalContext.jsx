import { createContext, useContext, useState, useCallback } from 'react'

const ModalContext = createContext(null)

export function ModalProvider({ children }) {
  const [modals, setModals] = useState({
    basic: false,
    confirm: false,
    form: false,
    nested: false,
  })

  const openModal = useCallback((id) => {
    setModals(prev => ({ ...prev, [id]: true }))
  }, [])

  const closeModal = useCallback((id) => {
    setModals(prev => ({ ...prev, [id]: false }))
  }, [])

  const closeAllModals = useCallback(() => {
    setModals({
      basic: false,
      confirm: false,
      form: false,
      nested: false,
    })
  }, [])

  return (
    <ModalContext.Provider value={{ modals, openModal, closeModal, closeAllModals }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}
