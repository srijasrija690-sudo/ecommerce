
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <h2>SHOPORA</h2>
      <p>Your style, your choice, your shopping destination.</p>

      <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Shopping Cart</Link>
      </div>

      <p className="copyright">
        © 2026 SHOPORA. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
