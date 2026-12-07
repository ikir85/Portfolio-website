import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../context/themeContext";

export default function Footer() {
  const { theme } = useContext(ThemeContext);
  const isLight = theme === "light";
  const year = new Date().getFullYear();

  return (
    <footer
      className={`w-full transition-colors duration-300 ${
        isLight
          ? "bg-white text-editorial-black"
          : "bg-editorial-black text-white"
      }`}
    >
      {/* Top separator */}
      <div
        className={`mx-6 md:mx-9 border-t ${
          isLight ? "border-editorial-black/10" : "border-white/10"
        }`}
      />

      <div className="flex flex-col-reverse items-center justify-between gap-4 px-6 py-4 md:flex-row md:gap-0 md:px-9">
        {/* Copyright */}
        <span className="label-sm">© {year} Riki Tinoza</span>

        {/* Right links */}
        <div className="flex items-center gap-8">
          <NavLink
            to="/contact"
            className={`nav-link ${
              isLight
                ? "text-editorial-black hover:text-accent"
                : "text-white hover:text-accent"
            }`}
          >
            Contact
          </NavLink>
        </div>
      </div>
    </footer>
  );
}
