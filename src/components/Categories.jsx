import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();

  const categories = [
    "Fiction",
    "Non-Fiction",
    "Sci-Fi",
    "Romance",
    "History",
    "Horror",
  ];

  return (
    <section className="categories">
      <h2>Book Categories</h2>

      <div className="category-grid">
        {categories.map((category) => (
          <div
            key={category}
            className="category-card"
            onClick={() => navigate(`/books/${category}`)}
          >
            <h3>{category}</h3>
            <p>Explore amazing {category} books</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
