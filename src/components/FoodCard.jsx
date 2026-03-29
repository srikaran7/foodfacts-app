import { useNavigate } from 'react-router-dom'

function FoodCard({ product }) {
  const navigate = useNavigate()
  const { product_name, brands, nutriments, image_small_url, code } = product

  const handleClick = () => {
    navigate(`/product/${code}`)
  }

  return (
    <div className="food-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      {image_small_url && (
        <img src={image_small_url} alt={product_name || 'Food item'} />
      )}
      <div className="food-card-content">
        <h3>{product_name || 'Untitled product'}</h3>
        {brands && <p>{brands}</p>}
        {nutriments?.energy && <p>Energy: {nutriments.energy} kcal</p>}
        <small>Code: {code}</small>
      </div>
    </div>
  )
}

export default FoodCard