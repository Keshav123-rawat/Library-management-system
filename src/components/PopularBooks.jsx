import { useSelector } from "react-redux";
import BookCard from "./BookCard";

function PopularBooks({ search }) {
  const books = useSelector((state) => state.books.books);

  const filteredBooks = books.filter((book) => {
    return (
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <section className="popular-books">
      {/* <h2>Popular Books</h2> */}
      <h2>{search.trim() === "" ? "Popular Books" : "Search Results"}</h2>

      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book.id} book={book} />)
        ) : (
          <h2>No Books Found</h2>
        )}
      </div>
    </section>
  );
}

export default PopularBooks;
