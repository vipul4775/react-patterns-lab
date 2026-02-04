import { useState, useRef, useCallback } from 'react'

/**
 * Lazy version of useFetch - doesn't fetch automatically
 * Returns a function to trigger the fetch manually
 */
export function useLazyFetch(url, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const abortControllerRef = useRef(null)

  const {
    onSuccess,
    onError,
    ...fetchOptions
  } = options

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
  }, [])

  const execute = useCallback(async (dynamicUrl, dynamicOptions = {}) => {
    abort() // Abort any ongoing request

    const finalUrl = dynamicUrl || url
    const finalOptions = { ...fetchOptions, ...dynamicOptions }

    abortControllerRef.current = new AbortController()
    
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(finalUrl, {
        ...finalOptions,
        signal: abortControllerRef.current.signal
      })

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }

      const result = await response.json()
      setData(result)
      setLoading(false)

      if (onSuccess) {
        onSuccess(result)
      }

      return result
    } catch (err) {
      if (err.name === 'AbortError') {
        console.log('Fetch aborted')
        return
      }

      setError(err.message || 'An error occurred')
      setLoading(false)

      if (onError) {
        onError(err)
      }

      throw err
    }
  }, [url, fetchOptions, onSuccess, onError, abort])

  return {
    data,
    loading,
    error,
    execute,
    abort
  }
}
