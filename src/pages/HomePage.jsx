import useFoodSearch from '../hooks/useFoodSearch'
import SearchBar from '../components/SearchBar'
import FoodList from '../components/FoodList'

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch()

  return (
    <div className="page">
      <h2>Search Nutrition Info</h2>

      <SearchBar onSearch={searchFood} />

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Error */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Results */}
      {!loading && !error && <FoodList products={results} />}
    </div>
  )
}

export default HomePage