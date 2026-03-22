import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FoodList from './components/FoodList'

function App() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async (query) => {
    try {
      setLoading(true)
      setHasSearched(true)

      const encodedQuery = encodeURIComponent(query)

      const response = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodedQuery}&search_simple=1&action=process&json=1`
      )

      const data = await response.json()

      const filteredProducts = data.products.filter(
        (p) => p.product_name && p.product_name.trim() !== ''
      )

      setResults(filteredProducts)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>Food Finder 🍔</h1>

      <SearchBar onSearch={handleSearch} />

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Before search */}
      {!loading && !hasSearched && (
        <p>Search for foods like "apple", "milk", or "bread" 🥑</p>
      )}

      {/* No results */}
      {!loading && hasSearched && results.length === 0 && (
        <p>No results found. Try something else.</p>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <FoodList products={results} />
      )}
    </div>
  )
}

export default App