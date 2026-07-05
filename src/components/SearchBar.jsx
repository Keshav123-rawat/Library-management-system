function SearchBar({ search, setSearch }) {
  return (
    <section className="home-search">
      <h2>Search Your Favorite Book</h2>

      <input
        type="text"
        placeholder="Search by title or author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </section>
  );
}

export default SearchBar;
