import style from "./Review.module.scss";
import raiting from "../../assets/svg/raiting.svg";
import { Autoplay, FreeMode, Pagination, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import "./styles.css";

export const Review = () => {
  const reviews = [
    {
      name: "Олексій Знамировський",
      text: "Класна фірма, покрасили супер. Дуже приємно, що віддали чисту вимиту тачку",
    },
    {
      name: "Вова Болтак",
      text: "Рено Лагуна. Швидко, якісно та недорого, виконали зварювальну роботу, за яку ніхто не хотів братися, щоб довести машину до належного стану. Всім раджу!!!",
    },
    {
      name: "Максим Старинець",
      text: "Якісна робота та приємні люди. Рекомендую!",
    },
    {
      name: "Вадим Пивторак",
      text: "Супер, хлопці молодці!!! Ціни чудові!!!",
    },
    {
      name: "Вікторія",
      text: "Фарбувала машину. Влаштувало все повністю: від швидкості фарбування до якості виконаних робіт) залишилась задоволена на 100%. Рекомендуватиму друзям.",
    },
    {
      name: "Евгений Wolf",
      text: "Jeep Compass. Роботою колективу задоволений, ставляться з розумінням до клієнта. Спасибі.",
    },
    {
      name: "Denis Mlt",
      text: "Индивидуальный подход к каждому авто, адекватная цена, качество. Советую!",
    },
  ];

  return (
    <>
      <section className={style.reviewContainer} id="review" data-reveal>
        <div className={style.reviewHeading}>
          <span className="section-chip">Що про нас говорять</span>
          <h2 className={`${style.reviewTitle} section-title`}>
            Відгуки клієнтів
          </h2>
        </div>
        <Swiper
          freeMode={true}
          spaceBetween={30}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Autoplay, FreeMode, Pagination, Navigation]}
          className="mySwiper"
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 40,
            },
          }}
          style={{
            "--swiper-pagination-color": "#d6b171",
            "--swiper-pagination-bullet-inactive-color": "#B3B3B3",
            "--swiper-pagination-bullet-inactive-opacity": "1",
            "--swiper-pagination-bullet-size": "10px",
            "--swiper-pagination-bullet-horizontal-gap": "6px",
          }}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.name}>
              <div className={style.reviewItem}>
                <span className={style.quoteMark}>“</span>
                <p className={style.clientName}>{review.name}</p>
                <p className={style.clientReview}>{review.text}</p>
                <img className={style.starImg} src={raiting}></img>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
};
