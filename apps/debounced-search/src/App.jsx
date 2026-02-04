import { useState, useEffect } from 'react'
import { Box, Container, Typography } from '@mui/material'
import SearchInput from './components/SearchInput'
import SearchResults from './components/SearchResults'
import { searchUsers } from './utils/api'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([])
      return
    }

    const fetchResults = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const data = await searchUsers(searchTerm)
        setResults(data)
      } catch (err) {
        setError('Failed to fetch results')
        setResults([])
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [searchTerm])

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Typography
          variant="h3"
          component="h1"
          align="center"
          sx={{ color: 'white', fontSize: '2.5rem', mb: 1 }}
        >
          Debounced Search
        </Typography>
        <Typography
          variant="subtitle1"
          align="center"
          sx={{ color: 'rgba(255, 255, 255, 0.9)', mb: 4, fontSize: '1.1rem' }}
        >
          Search for users with automatic debouncing
        </Typography>
        
        <SearchInput 
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search users..."
        />
        
        <SearchResults 
          results={results}
          loading={loading}
          error={error}
          searchTerm={searchTerm}
        />
      </Container>
    </Box>
  )
}

export default App
