import style from "./Gallery.module.scss";
import {
  Autoplay,
  EffectCoverflow,
  Pagination,
  Navigation,
  Keyboard,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";
import "react-tuby/css/main.css";

import "../review/styles.css";
import { useEffect, useRef, useState } from "react";
import video1 from "../../assets/video/001.m4v";
import video2 from "../../assets/video/002.m4v";
import video3 from "../../assets/video/003.m4v";
import video4 from "../../assets/video/004.m4v";
import video5 from "../../assets/video/005.m4v";
import video6 from "../../assets/video/006.m4v";
import video7 from "../../assets/video/007.m4v";
import video8 from "../../assets/video/008.m4v";
import GaleryVideo from "./GaleryVideo";
import car1 from "../../assets/img/gallery/001.jpg";
import car2 from "../../assets/img/gallery/002.jpg";
import car3 from "../../assets/img/gallery/003.jpg";
import car4 from "../../assets/img/gallery/004.jpg";
import car5 from "../../assets/img/gallery/005.jpg";

import car7 from "../../assets/img/gallery/007.jpg";
export const Gallery = () => {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const galleryRef = useRef(null);

  const works = [
    { id: "work-001", video: video1, image: car1, title: "Фарбування кузова" },
    { id: "work-002", video: video2, image: car2, title: "Відновлення після пошкоджень" },
    { id: "work-003", video: video3, image: car3, title: "Локальний ремонт" },
    { id: "work-004", video: video4, image: car4, title: "Підготовка та полірування" },
    { id: "work-005", video: video5, image: car5, title: "Повне оновлення авто" },
    { id: "work-006", video: video6, image: car7, title: "Відновлення геометрії" },
    { id: "work-007", video: video7, image: car3, title: "Детейлінг і фініш" },
    { id: "work-008", video: video8, image: car4, title: "Комплексний ремонт" },
  ];

  useEffect(() => {
    const galleryElement = galleryRef.current;

    if (!galleryElement) {
      return undefined;
    }

    const videoElements = galleryElement.querySelectorAll("[data-gallery-video]");

    const handleVideoPlay = (e) => {
      if (swiperInstance?.autoplay) {
        swiperInstance.autoplay.stop();
      }

      for (const video of videoElements) {
        if (e.target.id === video.id) {
          continue;
        }
        video.pause();
      }
    };

    const handleVideoPause = () => {
      const hasActiveVideo = Array.from(videoElements).some(
        (video) => !video.paused
      );

      if (!hasActiveVideo && swiperInstance?.autoplay) {
        swiperInstance.autoplay.start();
      }
    };

    for (const video of videoElements) {
      video.addEventListener("play", handleVideoPlay);
      video.addEventListener("pause", handleVideoPause);
    }

    return () => {
      for (const video of videoElements) {
        video.removeEventListener("play", handleVideoPlay);
        video.removeEventListener("pause", handleVideoPause);
      }
    };
  }, [swiperInstance]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 766px)");

    const handleDeviceChange = (e) => {
      if (e.matches) {
        setIsMobileView(true);
      } else {
        setIsMobileView(false);
      }
    };

    mediaQuery.addEventListener("change", handleDeviceChange);
    handleDeviceChange(mediaQuery);

    return () => {
      mediaQuery.removeEventListener("change", handleDeviceChange);
    };
  }, []);

  const pauseGalleryVideos = () => {
    const galleryElement = galleryRef.current;

    if (!galleryElement) {
      return;
    }

    const videoElements = galleryElement.querySelectorAll("[data-gallery-video]");

    videoElements.forEach((video) => {
      video.pause();
    });
  };

  const swiperStyles = {
    "--swiper-pagination-color": "#DFFF00",
    "--swiper-pagination-bullet-inactive-color": "#B3B3B3",
    "--swiper-pagination-bullet-inactive-opacity": "1",
    "--swiper-pagination-bullet-size": "10px",
    "--swiper-pagination-bullet-horizontal-gap": "6px",
  };

  return (
    <>
      <section className={style.galleryContainer} id="gallery" data-reveal ref={galleryRef}>
        <div className={style.galleryHeading}>
          <span className="section-chip">Галерея</span>
          <h2 className={`${style.galleryTitle} section-title`}>Виконані роботи</h2>
          <p className={`${style.galleryIntro} section-copy`}>
            Реальні кейси сервісу у форматі живої стрічки: відео та фото
            результатів, які можна переглядати без ривків і конфліктів з autoplay.
          </p>
        </div>
        <div className={style.gallerySliderShell}>
          <Swiper
            onSwiper={setSwiperInstance}
            onRealIndexChange={(swiper) => setActiveIndex(swiper.realIndex)}
            onSlideChange={pauseGalleryVideos}
            centeredSlides={true}
            loop={true}
            grabCursor={true}
            keyboard={{ enabled: true }}
            effect="coverflow"
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 120,
              modifier: 1,
              scale: 0.92,
              slideShadows: false,
            }}
            autoplay={{
              delay: 2800,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={!isMobileView}
            modules={[Autoplay, EffectCoverflow, Pagination, Navigation, Keyboard]}
            className={style.gallerySwiper}
            breakpoints={{
              0: {
                slidesPerView: 1.12,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 1.4,
                spaceBetween: 18,
              },
              768: {
                slidesPerView: 2.2,
                spaceBetween: 22,
              },
              1024: {
                slidesPerView: 2.8,
                spaceBetween: 26,
              },
              1280: {
                slidesPerView: 3.2,
                spaceBetween: 28,
              },
            }}
            style={swiperStyles}
          >
            {works.map((work) => (
              <SwiperSlide key={work.id} className={style.gallerySlide}>
                <article
                  className={`${style.galleryCard} ${
                    activeIndex === works.findIndex((item) => item.id === work.id)
                      ? style.galleryCardActive
                      : ""
                  }`}
                >
                  {isMobileView ? (
                    <img
                      src={work.image}
                      alt={work.title}
                      className={style.galleryContent}
                    />
                  ) : (
                    <GaleryVideo video={work.video} id={work.id} />
                  )}
                  <div className={style.galleryCaption}>
                    <span className={style.galleryIndex}>{work.id.replace("work-", "")}</span>
                    <p className={style.galleryLabel}>{work.title}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  );
};
