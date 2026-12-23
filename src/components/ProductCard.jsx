
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image">
        <img src={product.image} alt={product.title} />
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <div className="product-rating">
          ⭐ {product.rating?.rate ?? "N/A"}
          <span>({product.rating?.count ?? 0} reviews)</span>
        </div>

        <div className="product-bottom">
          <h3>${product.price.toFixed(2)}</h3>

          <button
            className="add-button"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={17} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
