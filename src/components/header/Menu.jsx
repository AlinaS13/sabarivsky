import CrossSVG from "../../assets/svg/header/Cross";
import { createPortal } from "react-dom";
import style from "./Menu.module.scss";

const navItems = [
  { href: "#about", label: "Про нас" },
  { href: "#services", label: "Послуги СТО під ключ" },
  { href: "#car", label: "Авто з США під ключ" },
  { href: "#gallery", label: "Виконані роботи" },
  { href: "#advantages", label: "Наші переваги" },
  { href: "#certificates", label: "Сертифікати та досягнення" },
  { href: "#partners", label: "Наші партнери" },
  { href: "#review", label: "Відгуки клієнтів" },
  { href: "#contacts", label: "Контакти" },
];

const Menu = ({ setIsMenuActive, isMenuActive }) => {
  const handleAnchorClick = (event, href) => {
    event.preventDefault();

    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);

    setIsMenuActive(false);

    if (!targetElement) {
      return;
    }

    window.history.replaceState(null, "", `#${targetId}`);

    window.setTimeout(() => {
      const headerOffset = 120;
      const elementPosition =
        targetElement.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: Math.max(0, elementPosition - headerOffset),
        behavior: "smooth",
      });
    }, 180);
  };

  const menuContent = (
    <div
      id="mobile-menu"
      className={`${style.backdrop} ${
        isMenuActive ? style.backdropActive : ""
      }`}
      aria-hidden={!isMenuActive}
    >
      <div className={style.navWrapper}>
        <div className={style.crossWrapper}>
          <button
            className={style.cross}
            type="button"
            onClick={() => setIsMenuActive(false)}
            aria-label="Закрити меню"
          >
            <CrossSVG />
          </button>
        </div>
        <nav>
          <ul className={style.navList}>
            {navItems.map((item) => (
              <li className={style.navItem} key={item.href}>
                <a
                  onClick={(event) => handleAnchorClick(event, item.href)}
                  className={style.navLink}
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(menuContent, document.body);
};

export default Menu;
