import logo from "../../assets/img/logo/logo-desk-2-x.png";
import style from "./Header.module.scss";

import BurgerSVG from "../../assets/svg/header/Burger";
import { useEffect, useState } from "react";
import Dropdown from "./Dropdown";
import Menu from "./Menu";
import { FaMapLocationDot } from "react-icons/fa6";

export const Header = () => {
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [isDropdownActive, setIsDropdownActive] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", isMenuActive);

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isMenuActive]);

  return (
    <header className={style.headerContainer} data-reveal>
      <div className={style.brandBox}>
        <img className={style.logo} src={logo} alt="СТО Сабарівський" />
        <div className={style.brandCopy}>
          <span className={style.brandLabel}>Body Repair Studio</span>
          <span className={style.brandCity}>Вінниця</span>
        </div>
      </div>
      <div className={style.headerContainerBox}>
        <Dropdown
          isDropdownActive={isDropdownActive}
          setIsDropdownActive={setIsDropdownActive}
        />
        <div className={style.headerMobileContact}>
          <span className={style.mobileStatus}>Працюємо з 09:00 до 18:00</span>
          <a href="tel:+38 098 749 70 66" className={style.headerMobileTel}>
            +38 098 749 70 66
          </a>

          <a href="tel:+38 096 556 50 00" className={style.headerMobileTel}>
            +38 096 556 50 00
          </a>
        </div>
        <a
          className={style.location}
          href="https://maps.app.goo.gl/3oj5fnEfjQmqMSfY8"
          target="_blank"
          rel="noopener noreferrer nofollow"
        >
          <FaMapLocationDot color="#d6b171" className={style.svgLocation} />
        </a>
        <button
          type="button"
          className={style.burgerMenuBtn}
          onClick={() => setIsMenuActive(true)}
          aria-expanded={isMenuActive}
          aria-controls="mobile-menu"
          aria-label="Відкрити меню"
        >
          <BurgerSVG />
        </button>
        <Menu setIsMenuActive={setIsMenuActive} isMenuActive={isMenuActive} />
      </div>

      <ul className={style.headerContact}>
        <li className={style.desktopStatus}>
          Професійне СТО та кузовний ремонт
        </li>
        <li>
          <a
            href="tel:+38 098 749 70 66"
            className={`${style.headerTel} app-btn-secondary`}
          >
            +38 098 749 70 66
          </a>
        </li>
        <li>
          <a
            href="tel:+38 096 556 50 00"
            className={`${style.headerTel} app-btn-secondary`}
          >
            +38 096 556 50 00
          </a>
        </li>
        <li>
          <a
            className={style.location}
            href="https://maps.app.goo.gl/3oj5fnEfjQmqMSfY8"
            target="_blank"
            rel="noopener noreferrer nofollow"
          >
            <FaMapLocationDot
              color="#d6b171"
              className={style.svgLocationTab}
            />
          </a>
        </li>
      </ul>
    </header>
  );
};
