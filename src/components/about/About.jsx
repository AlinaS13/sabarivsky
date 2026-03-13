import style from "./About.module.scss";

import about from "../../assets/img/photo-team.jpg";
export const About = () => {
  return (
    <section className={style.aboutContainer} id="about" data-reveal>
      <div className={style.aboutCopy}>
        <span className="section-chip">Хто ми є</span>
        <h2 className={`${style.aboutTitle} section-title`}>Про нас</h2>
        <div className={style.aboutTextBox}>
          <p className={style.aboutText}>
            СТО "Сабарівський малярний цех"- це надійний професійний сервіс
            автомобілів, розташований у місті Вінниці, спеціалізується на
            наданні високоякісних послуг з ремонту автомобілів. У нас ремонтні
            роботи проводяться з урахуванням найвищих стандартів якості.
          </p>
          <p className={style.aboutText}>
            Команда професіоналів забезпечує точність і дбайливість при кожному
            етапі ремонтних робіт Вашого авто.
          </p>
        </div>
        <div className={style.aboutHighlights}>
          <div className={style.highlightCard}>
            <strong>Кузовний ремонт</strong>
            <span>точна геометрія, локальні й повні відновлення</span>
          </div>
          <div className={style.highlightCard}>
            <strong>Досвідчена команда</strong>
            <span>майстри, які працюють із реальним виробничим темпом</span>
          </div>
        </div>
      </div>
      <div className={style.aboutMedia}>
        <img className={style.aboutImg} src={about} alt="car" />
      </div>
    </section>
  );
};
