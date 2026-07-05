// import { useState } from "react";
// import Hero from "../components/Hero";
// import Categories from "../components/Categories";
// import PopularBooks from "../components/PopularBooks";
// import SearchBar from "../components/SearchBar";

// function Home() {
//   const [search, setSearch] = useState("");

//   return (
//     <>
//       <Hero />

//       <SearchBar search={search} setSearch={setSearch} />

//       <Categories />

//       <PopularBooks search={search} />
//     </>
//   );
// }

// export default Home;

import { useState } from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import PopularBooks from "../components/PopularBooks";
import SearchBar from "../components/SearchBar";

function Home() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Hero />

      <SearchBar search={search} setSearch={setSearch} />

      {/* Search empty ho tabhi Categories dikhao */}
      {search.trim() === "" && <Categories />}

      <PopularBooks search={search} />
    </>
  );
}

export default Home;
