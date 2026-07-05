import { Link, useLocation } from "react-router-dom";

// 404 Page
function NotFound() {
  const location = useLocation();

  return (
    <div className="not-found">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Invalid URL:
        <br />
        <strong>{location.pathname}</strong>
      </p>

      <Link to="/" className="home-btn">
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;
