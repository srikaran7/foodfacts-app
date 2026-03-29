import { useState } from 'react'
import axios from 'axios'

function useFoodSearch() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const searchFood = async (query) => {
    if (!query) return

    setLoading(true)
    setError(null)

    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl`

      const response = await axios.get(url, {
        params: {
          search_terms: query,
          search_simple: 1,
          action: 'process',
          json: 1,
          page_size: 10
        }
      })

      const filtered = (response.data.products || []).filter(
        (item) => item.product_name && item.product_name.trim() !== ''
      )

      setResults(filtered)

    } catch (err) {
      setError('Something went wrong. Please try again.')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return { results, loading, error, searchFood }
}

export default useFoodSearch