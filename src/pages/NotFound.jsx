
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{
      textAlign: "center",
      padding: "100px 20px",
      minHeight: "55vh"
    }}>
      <h1 style={{ fontSize: "80px", color: "#6c3ce9" }}>
        404
      </h1>

      <h2>Page Not Found</h2>

      <p>The page you are looking for does not exist.</p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "12px 25px",
          background: "#6c3ce9",
          color: "white",
          textDecoration: "none",
          borderRadius: "8px"
        }}
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
