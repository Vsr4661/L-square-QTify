import React from "react";
import RightArrow from "../../../assets/RightArrow.svg";
import useSwiperEdges from "../useSwiperEdges";
import styles from "./CarouselRightNavigation.module.css";

function CarouselRightNavigation() {
  const { swiper, isEnd } = useSwiperEdges();
  if (isEnd) return null;
  return (
    <button
      type="button"
      className={styles.rightNavigation}
      onClick={() => swiper.slideNext()}
      aria-label="Next"
    >
      <img src={RightArrow} alt="" width={32} height={32} />
    </button>
  );
}

export default CarouselRightNavigation;
