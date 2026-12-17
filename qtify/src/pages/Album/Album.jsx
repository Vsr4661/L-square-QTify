import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Pagination from "@mui/material/Pagination";
import { fetchAlbum } from "../../api/api";
import { usePlayer } from "../../context/PlayerContext";
import { formatDuration, formatTotalDuration } from "../../utils/format";
import styles from "./Album.module.css";

const PAGE_SIZE = 13;
const LIBRARY_KEY = "qtify-library";

const readLibrary = () => {
  try {
    return JSON.parse(localStorage.getItem(LIBRARY_KEY)) || [];
  } catch {
    return [];
  }
};

function Album() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { current, playSong } = usePlayer();
  const [album, setAlbum] = useState(null);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [inLibrary, setInLibrary] = useState(() => readLibrary().includes(slug));

  useEffect(() => {
    let ignore = false;
    setAlbum(null);
    setError(false);
    setPage(1);
    setInLibrary(readLibrary().includes(slug));
    window.scrollTo(0, 0);
    fetchAlbum(slug)
      .then((data) => {
        if (!ignore) setAlbum(data);
      })
      .catch(() => {
        if (!ignore) setError(true);
      });
    return () => {
      ignore = true;
    };
  }, [slug]);

  const songs = useMemo(() => album?.songs ?? [], [album]);
  const pageCount = Math.max(1, Math.ceil(songs.length / PAGE_SIZE));
  const pageSongs = useMemo(
    () => songs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [songs, page]
  );
  const totalMs = songs.reduce((sum, s) => sum + (s.durationInMs || 0), 0);

  const toggleLibrary = () => {
    const lib = readLibrary();
    const next = lib.includes(slug) ? lib.filter((s) => s !== slug) : [...lib, slug];
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(next));
    setInLibrary(next.includes(slug));
  };

  const shuffle = () => {
    if (!songs.length) return;
    playSong(songs[Math.floor(Math.random() * songs.length)], album.title);
  };

  if (error) {
    return (
      <div className={styles.page}>
        <BackButton onClick={() => navigate(-1)} />
        <p className={styles.message}>Sorry, we couldn't load this album.</p>
      </div>
    );
  }

  if (!album) {
    return (
      <div className={styles.page}>
        <BackButton onClick={() => navigate(-1)} />
        <p className={styles.message}>Loading album…</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <BackButton onClick={() => navigate(-1)} />

      <header className={styles.hero}>
        <img src={album.image} alt={album.title} className={styles.cover} />
        <div className={styles.details}>
          <h1 className={styles.title}>{album.title}</h1>
          <p className={styles.description}>{album.description}</p>
          <p className={styles.stats}>
            {songs.length} songs • {formatTotalDuration(totalMs)} • {album.follows} Follows
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.shuffle} onClick={shuffle}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
              </svg>
              Shuffle
            </button>
            <button type="button" className={styles.library} onClick={toggleLibrary} aria-pressed={inLibrary}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {inLibrary ? <path d="M5 12l5 5L20 7" /> : <path d="M12 5v14M5 12h14" />}
              </svg>
              {inLibrary ? "In your library" : "Add to library"}
            </button>
          </div>
        </div>
      </header>

      <div className={styles.paginationRow}>
        <Pagination
          count={pageCount}
          page={page}
          onChange={(_, p) => setPage(p)}
          size="small"
          className={styles.pagination}
        />
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Artist</th>
            <th className={styles.duration}>Duration</th>
          </tr>
        </thead>
        <tbody>
          {pageSongs.map((song) => (
            <tr
              key={song.id}
              className={current?.id === song.id ? styles.playing : undefined}
              onClick={() => playSong(song, album.title)}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && playSong(song, album.title)}
            >
              <td>
                <div className={styles.songCell}>
                  <img src={song.image} alt="" className={styles.songImage} />
                  <span>{song.title}</span>
                </div>
              </td>
              <td className={styles.artist}>{song.artists.join(", ")}</td>
              <td className={styles.duration}>{formatDuration(song.durationInMs)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BackButton({ onClick }) {
  return (
    <button type="button" className={styles.back} onClick={onClick} aria-label="Back">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
    </button>
  );
}

export default Album;
