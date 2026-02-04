import { memo } from 'react'
import { Box } from '@mui/material'
import { useVirtualization } from '../hooks/useVirtualization'

const VirtualList = memo(({ 
  items, 
  itemHeight, 
  containerHeight, 
  renderItem,
  overscan = 3 
}) => {
  const {
    containerRef,
    visibleRange,
    totalHeight,
    offsetY
  } = useVirtualization({
    itemCount: items.length,
    itemHeight,
    containerHeight,
    overscan
  })

  const visibleItems = items.slice(visibleRange.start, visibleRange.end + 1)

  return (
    <Box
      ref={containerRef}
      sx={{
        height: containerHeight,
        overflowY: 'auto',
        position: 'relative',
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        border: '1px solid #e9ecef',
      }}
    >
      <Box sx={{ height: totalHeight, position: 'relative' }}>
        <Box
          sx={{
            transform: `translateY(${offsetY}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            p: 1,
          }}
        >
          {visibleItems.map((item, index) => (
            <Box key={visibleRange.start + index} sx={{ height: itemHeight }}>
              {renderItem(item, visibleRange.start + index)}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
})

VirtualList.displayName = 'VirtualList'

export default VirtualList
