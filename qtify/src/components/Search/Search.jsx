import React from "react";
import styles from "./Search.module.css";

function Search({ placeholder }) {
  return (
    <form className={styles.wrapper} onSubmit={(e) => e.preventDefault()}>
      <input className={styles.search} placeholder={placeholder} />
      <button className={styles.searchButton} type="submit" aria-label="Search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>
    </form>
  );
}

export default Search;
