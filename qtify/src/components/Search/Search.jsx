import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Search.module.css";

const MAX_RESULTS = 8;

const artistsOf = (album) => {
  const names = new Set();
  (album.songs || []).forEach((s) => (s.artists || []).forEach((a) => names.add(a)));
  return [...names].slice(0, 3).join(", ");
};

function Search({ placeholder, searchData = [] }) {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchData.filter((a) => a.title.toLowerCase().includes(q)).slice(0, MAX_RESULTS);
  }, [query, searchData]);

  // Close when clicking anywhere outside the search box.
  useEffect(() => {
    const onDown = (e) => {
      if (!wrapperRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const go = (album) => {
    if (!album) return;
    setOpen(false);
    setQuery("");
    navigate(`/album/${album.slug}`);
  };

  const onKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showDropdown = open && query.trim().length > 0;

  return (
    <div className={styles.container} ref={wrapperRef}>
      <form
        className={styles.wrapper}
        onSubmit={(e) => {
          e.preventDefault();
          go(results[active]);
        }}
      >
        <input
          className={styles.search}
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls="search-results"
          aria-autocomplete="list"
        />
        <button className={styles.searchButton} type="submit" aria-label="Search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
      </form>

      {showDropdown && (
        <ul id="search-results" className={styles.dropdown} role="listbox">
          {results.length === 0 ? (
            <li className={styles.empty}>No albums found</li>
          ) : (
            results.map((album, i) => (
              <li
                key={album.id}
                role="option"
                aria-selected={i === active}
                className={`${styles.option} ${i === active ? styles.active : ""}`}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(album);
                }}
              >
                <img src={album.image} alt="" className={styles.thumb} />
                <div className={styles.info}>
                  <p className={styles.albumTitle}>{album.title}</p>
                  <p className={styles.artists}>{artistsOf(album)}</p>
                </div>
                <span className={styles.follows}>{album.follows} Follows</span>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}

export default Search;
