import { useState } from "react";
import logo from "../assets/logo.svg";
import cube from "../assets/cube.svg";
import user from "../assets/user.svg";
import basket from "../assets/basket.svg";

import SearchField from "./SearchField";
import "./NavBar.css";

const links = [
  { href: "/", label: "Lampy" },
  { href: "/about", label: "Kolory" },
  { href: "/rooms", label: "Pomieszczenia" },
  { href: "/new", label: "Nowości" },
  { href: "/bestsellers", label: "Bestsellery" },
  { href: "/onsale", label: "Promocje" },
];

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar flex items-center gap-4 px-4 py-4 md:gap-6 md:px-8 xl:py-6 2xl:gap-12 2xl:px-12">
      <button
        type="button"
        className="flex flex-col gap-1.5 p-1 xl:hidden"
        onClick={() => setIsMenuOpen((open) => !open)}
        aria-label="Menu"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
      >
        <span className="block h-0.5 w-6 bg-white" />
        <span className="block h-0.5 w-6 bg-white" />
        <span className="block h-0.5 w-6 bg-white" />
      </button>

      <a href="/" className="navbar__logo">
        <img src={logo} alt="Logo" />
      </a>

      <ul className="navbar__links hidden gap-4 xl:flex 2xl:gap-8">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <div className="navbar__search ml-auto hidden min-w-40 flex-[0_1_320px] md:block">
        <SearchField />
      </div>

      <div className="lamp__configure__container ml-auto flex shrink-0 items-center gap-2 md:ml-0">
        <img src={cube} alt="Cube" />
        <span className="hidden whitespace-nowrap text-white 2xl:inline">
          Stwórz swoją lampę
        </span>
      </div>

      <div className="basket__navi__icon shrink-0">
        <img src={user} alt="User" />
      </div>

      <div className="basket__navi__icon shrink-0">
        <img src={basket} alt="Basket" />
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full flex flex-col gap-4 bg-black/20 px-4 py-6 xl:hidden"
        >
          <div className="md:hidden">
            <SearchField />
          </div>
          <ul className="navbar__links flex flex-col items-start gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
