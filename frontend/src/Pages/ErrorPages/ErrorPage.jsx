import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      <div className="text-center">
        <h1
          style={{
            fontSize: "120px",
            fontWeight: "bold",
            color: "#dc3545",
          }}>
          404
        </h1>

        <h2 className="mb-3">Oops! Page Not Found</h2>

        <p className="text-muted mb-4">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <Link to="/" className="btn btn-primary me-2">
          🏠 Go Home
        </Link>

        <Link to="/shop" className="btn btn-outline-dark">
          🛍 Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
