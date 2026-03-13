import { ContactUsForm } from "../contactUsForm/ContactUsForm";
import styles from "./Location.module.scss";
import { Map } from "./map/Map";

export const Location = () => {
  return (
    <section className={styles.locationContainer} data-reveal>
      <Map />
      <div className={styles.locationCard}>
        <span className="section-chip">Зв'язок</span>
        <h2 className={`${styles.locationTitle} section-title`}>Є запитання?</h2>
        <p className={`${styles.locationText} section-copy`}>
          Залиште контакти - ми зв'яжемося з Вами протягом 5 хвилин!
        </p>
        <ContactUsForm />
      </div>
    </section>
  );
};
