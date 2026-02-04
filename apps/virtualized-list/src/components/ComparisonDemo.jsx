import { useState, useMemo, memo } from 'react'
import { Box, Typography, Slider, Button, Paper, ButtonGroup } from '@mui/material'
import VirtualList from './VirtualList'
import ListItem from './ListItem'
import { generateMockData } from '../utils/mockData'

const RegularList = memo(({ items, itemHeight }) => {
  return (
    <Box
      sx={{
        height: 600,
        overflowY: 'auto',
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        border: '1px solid #e9ecef',
        p: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
      }}
    >
      {items.map((item, index) => (
        <Box key={index} sx={{ height: itemHeight }}>
          <ListItem item={item} index={index} />
        </Box>
      ))}
    </Box>
  )
})

RegularList.displayName = 'RegularList'

function ComparisonDemo() {
  const [itemCount, setItemCount] = useState(1000)
  const [showVirtual, setShowVirtual] = useState(true)
  
  const items = useMemo(() => generateMockData(itemCount), [itemCount])
  
  const itemHeight = 100
  const containerHeight = 600

  return (
    <Paper sx={{ p: 4, borderRadius: '16px', boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)', backgroundColor: 'white' }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="body1" sx={{ mb: 2, fontWeight: 600, color: '#333' }}>
            Number of Items: {itemCount.toLocaleString()}
          </Typography>
          <Slider
            value={itemCount}
            onChange={(e, value) => setItemCount(value)}
            min={100}
            max={10000}
            step={100}
            sx={{
              color: '#667eea',
              '& .MuiSlider-thumb': {
                width: 20,
                height: 20,
              },
            }}
          />
        </Box>

        <ButtonGroup fullWidth variant="contained" sx={{ mb: 3 }}>
          <Button
            onClick={() => setShowVirtual(true)}
            sx={{
              backgroundColor: showVirtual ? '#667eea' : '#e9ecef',
              color: showVirtual ? 'white' : '#666',
              '&:hover': {
                backgroundColor: showVirtual ? '#5568d3' : '#dee2e6',
              },
            }}
          >
            ⚡ Virtualized ({items.length} items)
          </Button>
          <Button
            onClick={() => setShowVirtual(false)}
            disabled={itemCount > 1000}
            sx={{
              backgroundColor: !showVirtual ? '#667eea' : '#e9ecef',
              color: !showVirtual ? 'white' : '#666',
              '&:hover': {
                backgroundColor: !showVirtual ? '#5568d3' : '#dee2e6',
              },
              '&:disabled': {
                backgroundColor: '#f8f9fa',
                color: '#999',
              },
            }}
          >
            🐌 Regular ({itemCount > 1000 ? 'Too many!' : `${items.length} items`})
          </Button>
        </ButtonGroup>
      </Box>

      <Box sx={{ mb: 4 }}>
        {showVirtual ? (
          <Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ color: '#333', mb: 0.5 }}>
                ⚡ Virtualized List
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Only renders visible items - handles 10,000+ items smoothly
              </Typography>
            </Box>
            <VirtualList
              items={items}
              itemHeight={itemHeight}
              containerHeight={containerHeight}
              renderItem={(item, index) => <ListItem item={item} index={index} />}
              overscan={3}
            />
          </Box>
        ) : (
          <Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ color: '#333', mb: 0.5 }}>
                🐌 Regular List
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Renders all items - performance degrades with many items
              </Typography>
            </Box>
            <RegularList items={items} itemHeight={itemHeight} />
          </Box>
        )}
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
        <Paper sx={{ p: 3, backgroundColor: '#f0f9ff', border: '2px solid #667eea' }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
            Virtualized List
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 3, color: '#666', lineHeight: 2 }}>
            <li>✅ Renders only ~10-15 visible items</li>
            <li>✅ Constant memory usage</li>
            <li>✅ Smooth scrolling with 10,000+ items</li>
            <li>✅ Fast initial render</li>
          </Box>
        </Paper>
        <Paper sx={{ p: 3, backgroundColor: '#fff5f5', border: '2px solid #dc3545' }}>
          <Typography variant="h6" sx={{ mb: 2, color: '#333' }}>
            Regular List
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 3, color: '#666', lineHeight: 2 }}>
            <li>❌ Renders all {itemCount.toLocaleString()} items</li>
            <li>❌ Memory grows with item count</li>
            <li>❌ Slow with 1,000+ items</li>
            <li>❌ Slow initial render</li>
          </Box>
        </Paper>
      </Box>
    </Paper>
  )
}

export default ComparisonDemo
