import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * Custom useFetch hook with advanced features
 * 
 * @param {string} url - The URL to fetch from
 * @param {Object} options - Fetch options and hook configuration
 * @param {Array} dependencies - Dependencies that trigger refetch
 * @returns {Object} - { data, loading, error, refetch, abort }
 */
export function useFetch(url, options = {}, dependencies = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // Use ref to track the AbortController
  const abortControllerRef = useRef(null)
  
  // Track if component is mounted to prevent state updates after unmount
  const isMountedRef = useRef(true)

  // Extract custom options
  const {
    skip = false,           // Skip automatic fetch
    onSuccess,              // Success callback
    onError,                // Error callback
    retries = 0,            // Number of retry attempts
    retryDelay = 1000,      // Delay between retries (ms)
    cache = false,          // Enable caching
    ...fetchOptions         // Standard fetch options
  } = options

  // Cache storage
  const cacheRef = useRef(new Map())

  // Abort the current request
  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
  }, [])

  // Fetch function with retry logic
  const fetchData = useCallback(async (attemptNumber = 0) => {
    // Check cache first
    if (cache && cacheRef.current.has(url)) {
      const cachedData = cacheRef.current.get(url)
      setData(cachedData)
      setLoading(false)
      return
    }

    // Create new AbortController for this request
    abortControllerRef.current = new AbortController()
    
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        signal: abortControllerRef.current.signal
      })

      // Handle HTTP errors
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }

      const result = await response.json()

      // Only update state if component is still mounted
      if (isMountedRef.current) {
        setData(result)
        setLoading(false)
        
        // Cache the result
        if (cache) {
          cacheRef.current.set(url, result)
        }

        // Call success callback
        if (onSuccess) {
          onSuccess(result)
        }
      }
    } catch (err) {
      // Don't treat abort as an error
      if (err.name === 'AbortError') {
        console.log('Fetch aborted')
        return
      }

      // Retry logic
      if (attemptNumber < retries) {
        console.log(`Retry attempt ${attemptNumber + 1} of ${retries}`)
        setTimeout(() => {
          fetchData(attemptNumber + 1)
        }, retryDelay)
        return
      }

      // Only update state if component is still mounted
      if (isMountedRef.current) {
        setError(err.message || 'An error occurred')
        setLoading(false)

        // Call error callback
        if (onError) {
          onError(err)
        }
      }
    }
  }, [url, fetchOptions, cache, onSuccess, onError, retries, retryDelay])

  // Refetch function (can be called manually)
  const refetch = useCallback(() => {
    abort() // Abort any ongoing request
    fetchData()
  }, [abort, fetchData])

  // Auto-fetch on mount and when dependencies change
  useEffect(() => {
    if (!skip && url) {
      fetchData()
    }

    // Cleanup function
    return () => {
      abort()
    }
  }, [url, skip, ...dependencies])

  // Track mounted state
  useEffect(() => {
    isMountedRef.current = true
    return () => {
      isMountedRef.current = false
    }
  }, [])

  return {
    data,
    loading,
    error,
    refetch,
    abort
  }
}
