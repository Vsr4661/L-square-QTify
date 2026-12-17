import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import CarouselLeftNavigation from "./CarouselLeftNavigation/CarouselLeftNavigation";
import CarouselRightNavigation from "./CarouselRightNavigation/CarouselRightNavigation";
import styles from "./Carousel.module.css";

/**
 * Reusable carousel: pass any list of items and a function that renders one.
 * Slides size themselves (slidesPerView "auto"), so the number of visible
 * items follows the screen width.
 */
function Carousel({ data, renderComponent, getKey = (item, i) => item.id ?? i }) {
  return (
    <div className={styles.wrapper}>
      <Swiper
        modules={[Navigation]}
        slidesPerView="auto"
        spaceBetween={40}
        allowTouchMove
        initialSlide={0}
      >
        <CarouselLeftNavigation slot="container-start" />
        <CarouselRightNavigation slot="container-start" />
        {data.map((item, i) => (
          <SwiperSlide key={getKey(item, i)} className={styles.slide}>
            {renderComponent(item)}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Carousel;
