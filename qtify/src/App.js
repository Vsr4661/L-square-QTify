import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import { fetchGenres, fetchNewAlbums, fetchSongs, fetchTopAlbums } from "./api/api";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main>
        <Section title="Top Albums" fetchData={fetchTopAlbums} />
        <Section title="New Albums" fetchData={fetchNewAlbums} />
        <Section
          title="Songs"
          type="song"
          fetchData={fetchSongs}
          fetchFilters={fetchGenres}
        />
      </main>
    </>
  );
}

export default App;
