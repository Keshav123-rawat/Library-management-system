import { useNavigate } from "react-router-dom";

function BookCard({ book }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/book/${book.id}`);
  };

  return (
    <div className="book-card" onClick={handleClick}>
      <img src={book.image} alt={book.title} />

      <div className="book-info">
        <h3>{book.title}</h3>

        <p className="author">by {book.author}</p>

        <span className="category">{book.category}</span>

        <p className="rating">⭐ {book.rating}</p>

        <button
          className="details-btn"
          onClick={(e) => {
            e.stopPropagation(); // Card click ko dobara trigger hone se rokega
            handleClick();
          }}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default BookCard;
