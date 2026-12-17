import { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";

const EVENTS = ["slideChange", "resize", "reachBeginning", "reachEnd", "fromEdge", "slidesUpdated"];

// Tracks whether the carousel is at its first or last position.
export default function useSwiperEdges() {
  const swiper = useSwiper();
  const [edges, setEdges] = useState({
    isBeginning: swiper?.isBeginning ?? true,
    isEnd: swiper?.isEnd ?? false,
  });

  useEffect(() => {
    if (!swiper) return undefined;
    const update = () =>
      setEdges((prev) =>
        prev.isBeginning === swiper.isBeginning && prev.isEnd === swiper.isEnd
          ? prev
          : { isBeginning: swiper.isBeginning, isEnd: swiper.isEnd }
      );
    update();
    EVENTS.forEach((e) => swiper.on(e, update));
    return () => EVENTS.forEach((e) => swiper.off(e, update));
  }, [swiper]);

  return { swiper, ...edges };
}
