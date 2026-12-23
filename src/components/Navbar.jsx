
import { Link } from "react-router-dom";
import { ShoppingBag, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <ShoppingBag size={27} />
        SHOPORA
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/">Products</Link>

        <Link to="/cart" className="cart-link">
          <ShoppingCart size={21} />
          Cart
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
