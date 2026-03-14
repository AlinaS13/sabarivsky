import { useEffect, useRef, useState } from "react";
import style from "./Hero.module.scss";
import { ContactUsModal } from "../contactUsModal/ContactUsModal";
import main from "../../assets/video/main.mp4";
import AutoPlaySilentVideo from "./MainVideo";
export const Hero = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const heroRef = useRef(null);

  const openModal = () => setIsOpenModal(true);
  const closeModal = () => setIsOpenModal(false);

  useEffect(() => {
    const heroElement = heroRef.current;

    if (!heroElement) {
      return undefined;
    }

    let frameId = null;

    const updateParallax = () => {
      const rect = heroElement.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const progress = Math.max(-1, Math.min(1, rect.top / viewportHeight));
      const translateY = progress * -36;
      const overlayShift = progress * -18;

      heroElement.style.setProperty("--hero-video-shift", `${translateY}px`);
      heroElement.style.setProperty(
        "--hero-overlay-shift",
        `${overlayShift}px`,
      );
      frameId = null;
    };

    const requestUpdate = () => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(updateParallax);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <section className={style.heroContainer} data-reveal ref={heroRef}>
      <div className={style.heroVideoWrp}>
        <AutoPlaySilentVideo
          video={main}
          id="video-main"
          className={style.heroVideo}
        />
      </div>
      <div className={style.heroOverlay}></div>
      <div className={style.heroContent}>
        <div className={style.heroLead}>
          <span className="section-chip">
            Кузовний ремонт | СТО | Детейлінг
          </span>
          <div className={style.heroInlineMeta}>
            <span className={style.heroMetaBadge}>Вінниця</span>
            <span className={style.heroMetaBadge}>Швидкий запис</span>
            <span className={style.heroMetaBadge}>Під ключ</span>
          </div>
          <h1 className={style.heroTitle}>
            Сервіс, якому
            <span className={style.heroAccent}> довіряють</span>
            <h2 className={style.heroTitle}>швидко, точно та якісно</h2>
          </h1>
          <p className={style.heroText}>
            Професійний автосервіс у Вінниці для кузовного ремонту, фарбування,
            технічного обслуговування та авто з США під ключ. Поєднуємо точність
            процесу, сучасне обладнання та сильну команду професійних майстрів.
          </p>
          <div className={style.heroBtnWrp}>
            <button
              onClick={() => openModal()}
              type="button"
              className={style.heroBtn}
            >
              <span className={style.heroBtnText}>Звʼязатися з нами</span>
            </button>
            <a href="#services" className={style.heroGhostBtn}>
              <span className={style.heroGhostText}>Дивитися послуги</span>
            </a>
          </div>
        </div>
        <div className={style.heroStats}>
          <div className={style.heroStatCard}>
            <span className={style.heroStatValue}>10+</span>
            <p className={style.heroStatLabel}>
              років практики та складних кейсів
            </p>
          </div>
          <div className={style.heroStatCard}>
            <span className={style.heroStatValue}>Full Cycle</span>
            <p className={style.heroStatLabel}>
              від діагностики до фінального полірування
            </p>
          </div>
          <div className={style.heroStatCard}>
            <span className={style.heroStatValue}>USA Cars</span>
            <p className={style.heroStatLabel}>
              підбір, логістика, відновлення та запуск під ключ
            </p>
          </div>
        </div>
      </div>
      {isOpenModal && (
        <ContactUsModal isOpen={isOpenModal} onClose={closeModal} />
      )}
    </section>
  );
};
