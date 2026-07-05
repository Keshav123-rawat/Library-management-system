import { useNavigate } from "react-router-dom";
function Hero() {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Discover Your Next Great Read</h1>
        <p>
          Explore thousands of books from different categories and build your
          personal digital library.
        </p>
        <button className="hero-btn" onClick={() => navigate("/books/all")}>
          Browse Books
        </button>{" "}
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600"
          alt="Library"
        />
      </div>
    </section>
  );
}

export default Hero;
