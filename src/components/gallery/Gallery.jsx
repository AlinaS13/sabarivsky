import { useEffect, useMemo, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiPlay } from "react-icons/fi";
import style from "./Gallery.module.scss";
import video1 from "../../assets/video/001.m4v";
import video2 from "../../assets/video/002.m4v";
import video3 from "../../assets/video/003.m4v";
import video4 from "../../assets/video/004.m4v";
import video5 from "../../assets/video/005.m4v";
import video6 from "../../assets/video/006.m4v";
import video7 from "../../assets/video/007.m4v";
import video8 from "../../assets/video/008.m4v";
import car1 from "../../assets/img/gallery/001.jpg";
import car2 from "../../assets/img/gallery/002.jpg";
import car3 from "../../assets/img/gallery/003.jpg";
import car4 from "../../assets/img/gallery/004.jpg";
import car5 from "../../assets/img/gallery/005.jpg";
import car7 from "../../assets/img/gallery/007.jpg";

const works = [
  {
    id: "001",
    video: video1,
    image: car1,
    title: "Фарбування кузова",
    description:
      "Акуратне відновлення кольору та фінішне полірування з чистим глянцем.",
  },
  {
    id: "002",
    video: video2,
    image: car2,
    title: "Відновлення після пошкоджень",
    description:
      "Кузовний ремонт із поверненням правильної геометрії та охайного вигляду.",
  },
  {
    id: "003",
    video: video3,
    image: car3,
    title: "Локальний ремонт",
    description:
      "Точкове усунення дефектів без зайвого втручання в цілісність деталей.",
  },
  {
    id: "004",
    video: video4,
    image: car4,
    title: "Підготовка та полірування",
    description:
      "Етапи підготовки поверхні та делікатний фініш для глибокого блиску.",
  },
  {
    id: "005",
    video: video5,
    image: car5,
    title: "Повне оновлення авто",
    description:
      "Комплекс робіт для свіжого зовнішнього вигляду і візуально нового стану авто.",
  },
  {
    id: "006",
    video: video6,
    image: car7,
    title: "Відновлення геометрії",
    description:
      "Точна робота з формою кузова перед фарбуванням і фінальним складанням.",
  },
  {
    id: "007",
    video: video7,
    image: car3,
    title: "Детейлінг і фініш",
    description:
      "Останні штрихи, що збирають весь результат в цілісний premium-образ.",
  },
  {
    id: "008",
    video: video8,
    image: car4,
    title: "Комплексний ремонт",
    description:
      "Повний цикл робіт від діагностики до фінальної перевірки якості.",
  },
];

export const Gallery = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeVideoRef = useRef(null);
  const thumbnailRefs = useRef([]);

  const activeWork = useMemo(() => works[activeIndex], [activeIndex]);

  useEffect(() => {
    const activeThumbnail = thumbnailRefs.current[activeIndex];

    if (activeThumbnail) {
      activeThumbnail.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeVideoRef.current) {
      activeVideoRef.current.pause();
      activeVideoRef.current.load();
    }
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? works.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === works.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section
      className={style.galleryContainer}
      id="gallery"
      data-reveal
      aria-labelledby="gallery-title"
    >
      <div className={style.galleryHeading}>
        <span className="section-chip">Галерея</span>
        <h2 id="gallery-title" className={`${style.galleryTitle} section-title`}>
          Виконані роботи
        </h2>
        <p className={`${style.galleryIntro} section-copy`}>
          Замінили кільцеву карусель на більш стабільну showcase-галерею:
          одне активне відео, чіткі прев&apos;ю і швидке перемикання без ривків.
        </p>
      </div>

      <div className={style.galleryShowcase}>
        <article className={style.featuredCard}>
          <div className={style.featuredMedia}>
            <img
              src={activeWork.image}
              alt=""
              aria-hidden="true"
              className={style.featuredPoster}
            />
            <video
              key={activeWork.id}
              ref={activeVideoRef}
              className={style.featuredVideo}
              controls
              preload="metadata"
              playsInline
              poster={activeWork.image}
            >
              <source src={activeWork.video} type="video/mp4" />
            </video>
            <div className={style.featuredOverlay}>
              <span className={style.featuredBadge}>
                <FiPlay />
                Реальний кейс
              </span>
            </div>
          </div>

          <div className={style.featuredBody}>
            <div>
              <p className={style.featuredIndex}>Проєкт {activeWork.id}</p>
              <h3 className={style.featuredTitle}>{activeWork.title}</h3>
              <p className={style.featuredDescription}>
                {activeWork.description}
              </p>
            </div>

            <div className={style.featuredControls}>
              <button
                type="button"
                onClick={handlePrev}
                className={style.controlButton}
                aria-label="Попередня робота"
              >
                <FiArrowLeft />
              </button>
              <div className={style.featuredMeta}>
                <span>{String(activeIndex + 1).padStart(2, "0")}</span>
                <span className={style.metaDivider} />
                <span>{String(works.length).padStart(2, "0")}</span>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className={style.controlButton}
                aria-label="Наступна робота"
              >
                <FiArrowRight />
              </button>
            </div>
          </div>
        </article>

        <div className={style.thumbnailRail} aria-label="Список виконаних робіт">
          {works.map((work, index) => (
            <button
              key={work.id}
              type="button"
              ref={(node) => {
                thumbnailRefs.current[index] = node;
              }}
              className={`${style.thumbnailCard} ${
                index === activeIndex ? style.thumbnailCardActive : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-pressed={index === activeIndex}
            >
              <div className={style.thumbnailMedia}>
                <img
                  src={work.image}
                  alt={work.title}
                  className={style.thumbnailImage}
                />
                <span className={style.thumbnailPlay}>
                  <FiPlay />
                </span>
              </div>
              <div className={style.thumbnailBody}>
                <span className={style.thumbnailIndex}>{work.id}</span>
                <span className={style.thumbnailTitle}>{work.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
