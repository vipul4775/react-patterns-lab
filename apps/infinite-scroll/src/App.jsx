import { useState, useEffect, useRef, useCallback } from 'react'
import { Box, Container, Typography, Card, CardContent, CircularProgress } from '@mui/material'

function App() {
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasMore, setHasMore] = useState(true)
  const observerRef = useRef(null)

  // Simulate API call to fetch items
  const fetchItems = useCallback(async (pageNum) => {
    setLoading(true)
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    // Generate mock data (20 items per page, max 5 pages)
    const newItems = Array.from({ length: 20 }, (_, i) => ({
      id: (pageNum - 1) * 20 + i + 1,
      title: `Item ${(pageNum - 1) * 20 + i + 1}`,
      description: `This is the description for item ${(pageNum - 1) * 20 + i + 1}`
    }))
    
    setItems(prev => [...prev, ...newItems])
    setHasMore(pageNum < 10) // Stop after 5 pages
    setLoading(false)
  }, [])

  // Load initial items
  useEffect(() => {
    fetchItems(page)
  }, [])

  // Intersection Observer callback
  const lastItemRef = useCallback((node) => {
    
    if (loading) return
    if (observerRef.current) observerRef.current.disconnect()
    
    observerRef.current = new IntersectionObserver(entries => {
      console.log('REF ENTRY:', entries)
      if (entries[0].isIntersecting && hasMore) {
        setPage(prev => prev + 1)
      }
    })
    
    if (node) observerRef.current.observe(node)
  }, [loading, hasMore])

  // Fetch more items when page changes
  useEffect(() => {
    if (page > 1) {
      fetchItems(page)
    }
  }, [page, fetchItems])

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" align="center" gutterBottom sx={{ color: '#333', mb: 4 }}>
        Infinite Scroll Demo
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map((item, index) => {
          const isLastItem = index === items.length - 5
          return (
            <Card
              key={item.id}
              ref={isLastItem ? lastItemRef : null}
              sx={{
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 4
                }
              }}
            >
              <CardContent>
                <Typography variant="h6" component="h3" sx={{ color: '#2c3e50', mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          )
        })}
      </Box>
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 4, gap: 2 }}>
          <CircularProgress size={24} />
          <Typography variant="body1" color="text.secondary">
            Loading more items...
          </Typography>
        </Box>
      )}
      {!hasMore && (
        <Typography variant="body1" align="center" sx={{ py: 4, color: 'text.secondary' }}>
          No more items to load
        </Typography>
      )}
    </Container>
  )
}

export default App
