import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { NavbarElement } from "./NavbarElement";
import { ThemeContext } from "../context/themeContext";
import { BurgerMenu } from "./burgerMenu";

const navLinks = [
  { href: "/", name: "Home" },
  { href: "/about", name: "À propos" },
  { href: "/webProject", name: "Projets web" },
  { href: "/contact", name: "Contact" },
] as const;

/** Minimal sun/moon toggle */
const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isLight = theme === "light";

  return (
    <button
      onClick={toggleTheme}
      aria-label="Basculer le thème"
      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-200 ${
        isLight
          ? "border-editorial-black text-editorial-black hover:bg-editorial-black hover:text-white"
          : "border-white text-white hover:bg-white hover:text-editorial-black"
      }`}
    >
      {isLight ? (
        /* Moon icon */
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ) : (
        /* Sun icon */
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      )}
    </button>
  );
};

export default function Navbar() {
  const { theme } = useContext(ThemeContext);
  const [hamburgerOpen, setHamburgerOpen] = useState(false);
  const isLight = theme === "light";

  return (
    <header
      className={`relative w-full transition-colors duration-300 ${
        isLight ? "bg-white" : "bg-editorial-black"
      }`}
    >
      {/* Main navbar row */}
      <div className="flex items-start justify-between px-6 pt-4 pb-0 md:px-9 md:pt-6">
        {/* Brand name — editorial large */}
        <Link to="/" className="group z-10 flex flex-col leading-none">
          <span
            className={`font-syne font-black tracking-tighter transition-colors duration-200 text-4xl md:text-7xl ${
              isLight
                ? "text-editorial-black group-hover:text-accent"
                : "text-white group-hover:text-accent"
            }`}
          >
            RIKI
          </span>
          <span
            className={`font-syne font-black tracking-tighter transition-colors duration-200 text-4xl md:text-8xl ${
              isLight
                ? "text-editorial-black group-hover:text-accent"
                : "text-white group-hover:text-accent"
            }`}
          >
            TINOZA
          </span>
        </Link>

        {/* Right side: nav + toggle */}
        <div className="flex flex-col items-end gap-4 pt-2">
          {/* Desktop nav links */}
          <nav className="hidden gap-8 md:flex">
            {navLinks.map((navLink) => (
              <NavbarElement
                href={navLink.href}
                name={navLink.name}
                key={navLink.href}
              />
            ))}
          </nav>

          {/* Theme toggle + hamburger row */}
          <div className="flex items-center gap-4">
            <ThemeToggleButton />
            {/* Hamburger (mobile only) */}
            <div
              className="md:hidden cursor-pointer"
              onClick={() => setHamburgerOpen((v) => !v)}
            >
              <BurgerMenu isOpen={hamburgerOpen} theme={theme} />
            </div>
          </div>
        </div>
      </div>

      {/* Thin bottom separator line */}
      <div
        className={`mt-4 mx-6 md:mx-9 border-t ${
          isLight ? "border-editorial-black/10" : "border-white/10"
        }`}
      />

      {/* Mobile menu overlay */}
      {hamburgerOpen && (
        <div
          className={`fixed inset-0 z-50 flex flex-col ${
            isLight ? "bg-white" : "bg-editorial-black"
          }`}
        >
          {/* Close button row */}
          <div className="flex justify-end px-6 pt-6">
            <button
              onClick={() => setHamburgerOpen(false)}
              aria-label="Fermer le menu"
              className={`text-2xl font-bold ${
                isLight ? "text-editorial-black" : "text-white"
              }`}
            >
              ✕
            </button>
          </div>

          {/* Mobile nav links */}
          <nav className="flex flex-1 flex-col items-start justify-center gap-8 px-10">
            {navLinks.map((navLink) => (
              <div
                key={navLink.href}
                onClick={() => setHamburgerOpen(false)}
              >
                <NavbarElement href={navLink.href} name={navLink.name} />
              </div>
            ))}
          </nav>

          {/* Footer of mobile menu */}
          <div
            className={`px-10 pb-10 label-sm ${
              isLight ? "text-editorial-black" : "text-white"
            }`}
          >
            Développeur Front-End
          </div>
        </div>
      )}
    </header>
  );
}
