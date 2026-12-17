import React from "react";
import Hero from "../../components/Hero/Hero";
import Section from "../../components/Section/Section";
import FAQ from "../../components/FAQ/FAQ";
import { fetchGenres, fetchNewAlbums, fetchSongs, fetchTopAlbums } from "../../api/api";

function Home() {
  return (
    <>
      <Hero />
      <main>
        <Section title="Top Albums" fetchData={fetchTopAlbums} />
        <Section title="New Albums" fetchData={fetchNewAlbums} />
        <Section title="Songs" type="song" fetchData={fetchSongs} fetchFilters={fetchGenres} />
        <FAQ />
      </main>
    </>
  );
}

export default Home;
