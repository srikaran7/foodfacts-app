import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Fetch product by barcode
  useEffect(() => {
    let cancelled = false;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        );

        if (!cancelled) {
          const data = res.data.product;

          if (data) {
            setProduct({
              ...data,
              code: barcode // ✅ ensure code exists
            });
          } else {
            setProduct(null);
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError("Failed to load product. Please try again.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProduct();

    return () => {
      cancelled = true; // ✅ cleanup
    };
  }, [barcode]);

  // ✅ Check if saved
  const isSaved = saved.some(p => p.code === barcode);

  // ✅ Toggle save/remove
  const handleSaveToggle = () => {
    if (!product) return;

    if (isSaved) {
      dispatch({ type: "REMOVE", code: barcode });
    } else {
      dispatch({ type: "ADD", product: product });
    }
  };

  // ✅ UI states
  if (loading) return <p>Loading product details...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!product) return <p>Product not found.</p>;

  return (
    <div className="detail-page">
      {/* 🔙 Back Button */}
      <button onClick={() => navigate(-1)}>← Back</button>

      {/* 🧾 Product Header */}
      <div className="detail-header">
        <img
          src={product.image_url}
          alt={product.product_name}
          width="200"
        />
        <h2>{product.product_name}</h2>
        <p>{product.brands}</p>
      </div>

      {/* 🥗 Nutrition Info */}
      <div className="nutrition-table">
        <h3>Nutrition per 100g</h3>
        <ul>
          <li>Energy: {product.nutriments?.energy || "N/A"} kcal</li>
          <li>Fat: {product.nutriments?.fat || "N/A"} g</li>
          <li>Carbs: {product.nutriments?.carbohydrates || "N/A"} g</li>
          <li>Sugar: {product.nutriments?.sugars || "N/A"} g</li>
          <li>Protein: {product.nutriments?.proteins || "N/A"} g</li>
          <li>Salt: {product.nutriments?.salt || "N/A"} g</li>
        </ul>
      </div>

      {/* ⭐ Save Button */}
      <button onClick={handleSaveToggle}>
        {isSaved ? "★ Remove from Saved" : "☆ Save to My List"}
      </button>
    </div>
  );
}

export default DetailPage;