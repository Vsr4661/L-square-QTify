import React, { useEffect, useRef, useState } from "react";
import { usePlayer } from "../../context/PlayerContext";
import { formatTime } from "../../utils/format";
import styles from "./Player.module.css";

function Player() {
  const { current, playRequest } = usePlayer();
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Start playback whenever a song is picked.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    setTime(0);
    audio.play().catch(() => setPlaying(false));
  }, [current, playRequest]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  };

  const seek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    audio.currentTime = Number(e.target.value);
    setTime(audio.currentTime);
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div className={styles.player} aria-label="Song player">
      <audio
        ref={audioRef}
        src={current?.src}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      <div className={styles.nowPlaying}>
        {current ? (
          <>
            <img src={current.image} alt="" className={styles.cover} />
            <div className={styles.meta}>
              <p className={styles.songName}>{current.title}</p>
              <p className={styles.albumName}>
                {current.albumTitle || current.artists?.join(", ")}
              </p>
            </div>
          </>
        ) : (
          <p className={styles.albumName}>Pick a song to start listening</p>
        )}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.playButton}
          onClick={toggle}
          disabled={!current}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10-6.5a1 1 0 0 0 0-1.72l-10-6.5A1 1 0 0 0 8 5.5z" />
            </svg>
          )}
        </button>
        <div className={styles.timeline}>
          <span>{formatTime(time)}</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(time, duration || 0)}
            onChange={seek}
            disabled={!current}
            className={styles.progress}
            style={{ "--progress": `${progress}%` }}
            aria-label="Seek"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className={styles.spacer} />
    </div>
  );
}

export default Player;
