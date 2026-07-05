// Navigation Bar Component
import { Link } from "react-router-dom";

function Navbar({ search, setSearch }) {
  return (
    <nav className="navbar">
      <h2 className="logo">LibraryHub</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/books/all">Browse Books</Link>
        <Link to="/add-book">Add Book</Link>
      </div>
    </nav>
  );
}

export default Navbar;
