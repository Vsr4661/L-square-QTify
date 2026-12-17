import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

/**
 * The QTify API has song metadata but no audio, so every song is mapped to
 * one of SoundHelix's royalty-free demo tracks (same song -> same track).
 */
const DEMO_TRACKS = 16;
const audioFor = (id = "") => {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return `https://www.soundhelix.com/examples/mp3/SoundHelix-Song-${(hash % DEMO_TRACKS) + 1}.mp3`;
};

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [current, setCurrent] = useState(null);
  const [playRequest, setPlayRequest] = useState(0);

  // song: { id, title, image, artists }, albumTitle optional
  const playSong = useCallback((song, albumTitle) => {
    setCurrent({ ...song, albumTitle: albumTitle ?? song.albumTitle, src: audioFor(song.id) });
    setPlayRequest((n) => n + 1);
  }, []);

  const value = useMemo(() => ({ current, playSong, playRequest }), [current, playSong, playRequest]);
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export const usePlayer = () => useContext(PlayerContext);
