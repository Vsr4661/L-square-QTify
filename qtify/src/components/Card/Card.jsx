import React from "react";
import Chip from "@mui/material/Chip";
import styles from "./Card.module.css";

function Card({ data, type = "album" }) {
  const { image, follows, likes, title } = data;
  const chipLabel = type === "song" ? `${likes} Likes` : `${follows} Follows`;
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
        <div className={styles.banner}>
          <Chip label={chipLabel} size="small" className={styles.chip} />
        </div>
      </div>
      <div className={styles.titleWrapper}>
        <p className={styles.title}>{title}</p>
      </div>
    </div>
  );
}

export default Card;
