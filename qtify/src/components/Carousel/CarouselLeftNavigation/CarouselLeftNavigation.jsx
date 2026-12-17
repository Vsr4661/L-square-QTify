import React from "react";
import LeftArrow from "../../../assets/LeftArrow.svg";
import useSwiperEdges from "../useSwiperEdges";
import styles from "./CarouselLeftNavigation.module.css";

function CarouselLeftNavigation() {
  const { swiper, isBeginning } = useSwiperEdges();
  if (isBeginning) return null;
  return (
    <button
      type="button"
      className={styles.leftNavigation}
      onClick={() => swiper.slidePrev()}
      aria-label="Previous"
    >
      <img src={LeftArrow} alt="" width={32} height={32} />
    </button>
  );
}

export default CarouselLeftNavigation;
