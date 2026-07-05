// Book Details Page
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const books = useSelector((state) => state.books.books);

  const book = books.find((book) => book.id === Number(id));

  if (!book) {
    return <h2>Book Not Found</h2>;
  }

  return (
    <div className="book-details">
      <img src={book.image} alt={book.title} />

      <div className="details-content">
        <h1>{book.title}</h1>

        <h3>Author: {book.author}</h3>

        <p>
          <strong>Category:</strong> {book.category}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {book.rating}
        </p>

        <p>{book.description}</p>

        <button onClick={() => navigate(-1)}>← Back</button>
      </div>
    </div>
  );
}

export default BookDetails;
