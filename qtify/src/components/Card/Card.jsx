import React from "react";
import { Link } from "react-router-dom";
import Chip from "@mui/material/Chip";
import { usePlayer } from "../../context/PlayerContext";
import styles from "./Card.module.css";

function Card({ data, type = "album" }) {
  const { image, follows, likes, title } = data;
  const { playSong } = usePlayer();
  const isSong = type === "song";
  const chipLabel = isSong ? `${likes} Likes` : `${follows} Follows`;

  const content = (
    <>
      <div className={styles.card}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
        <div className={styles.banner}>
          <Chip label={chipLabel} size="small" className={styles.chip} />
        </div>
      </div>
      <div className={styles.titleWrapper}>
        <p className={styles.title}>{title}</p>
      </div>
    </>
  );

  // Albums open their details page; songs start playing in the player.
  return isSong ? (
    <button type="button" className={`${styles.wrapper} ${styles.clickable}`} onClick={() => playSong(data)}>
      {content}
    </button>
  ) : (
    <Link to={`/album/${data.slug}`} className={`${styles.wrapper} ${styles.clickable}`}>
      {content}
    </Link>
  );
}

export default Card;
