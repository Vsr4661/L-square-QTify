import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Player from "./components/Player/Player";
import Home from "./pages/Home/Home";
import Album from "./pages/Album/Album";
import { PlayerProvider } from "./context/PlayerContext";
import { fetchNewAlbums, fetchTopAlbums } from "./api/api";

function App() {
  const [searchData, setSearchData] = useState([]);

  // Albums for the navbar search: top + new, without duplicates.
  useEffect(() => {
    Promise.all([fetchTopAlbums(), fetchNewAlbums()])
      .then(([top, fresh]) => {
        const bySlug = new Map([...top, ...fresh].map((a) => [a.slug, a]));
        setSearchData([...bySlug.values()]);
      })
      .catch((err) => console.error("Failed to load search data:", err));
  }, []);

  return (
    <BrowserRouter>
      <PlayerProvider>
        <Navbar searchData={searchData} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/album/:slug" element={<Album />} />
        </Routes>
        <Player />
      </PlayerProvider>
    </BrowserRouter>
  );
}

export default App;
