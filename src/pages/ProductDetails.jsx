
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        if (!data || !data.id) {
          throw new Error("Product not found");
        }

        setProduct(data);
      } catch {
        setError("Unable to load this product.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="status-message">Loading product...</div>;
  }

  if (error) {
    return (
      <div className="status-message">
        {error}
        <p><Link to="/">Back to Home</Link></p>
      </div>
    );
  }

  return (
    <section className="details-page">
      <Link to="/" className="back-link">← Back to Products</Link>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="details-category">{product.category}</p>

          <h1>{product.title}</h1>

          <p className="details-rating">
            ⭐ {product.rating?.rate ?? "N/A"}
            ({product.rating?.count ?? 0} reviews)
          </p>

          <h2>${product.price.toFixed(2)}</h2>

          <h3>Description</h3>
          <p className="description">{product.description}</p>

          <button
            className="details-add-button"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
