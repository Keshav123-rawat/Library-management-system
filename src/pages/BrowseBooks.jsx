// Browse Books Page

import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";

function BrowseBooks() {
  const { category } = useParams();

  const books = useSelector((state) => state.books.books);

  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) => {
    const matchCategory = category === "all" || book.category === category;

    const matchSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <section className="browse-page">
      <h1>Browse Books</h1>

      <SearchBar search={search} setSearch={setSearch} />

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

export default BrowseBooks;
