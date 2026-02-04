import { useState, useEffect, useRef, useMemo } from 'react'

/**
 * Custom hook for list virtualization
 * Only renders visible items in the viewport
 */
export function useVirtualization({
  itemCount,
  itemHeight,
  containerHeight,
  overscan = 3
}) {
  const [scrollTop, setScrollTop] = useState(0)
  const containerRef = useRef(null)

  // Calculate visible range
  const { visibleRange, totalHeight, offsetY } = useMemo(() => {
    const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)
    const endIndex = Math.min(
      itemCount - 1,
      Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
    )

    return {
      visibleRange: { start: startIndex, end: endIndex },
      totalHeight: itemCount * itemHeight,
      offsetY: startIndex * itemHeight
    }
  }, [scrollTop, itemHeight, itemCount, containerHeight, overscan])

  // Handle scroll
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      setScrollTop(container.scrollTop)
    }

    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  return {
    containerRef,
    visibleRange,
    totalHeight,
    offsetY,
    scrollTop
  }
}
