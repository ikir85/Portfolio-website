import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ThemeContext } from "../components/context/themeContext";
import { useContext } from "react";
import usePageMeta from "../hooks/usePageMeta";

const Layout = () => {
  const { theme } = useContext(ThemeContext);
  const isLight = theme === "light";
  usePageMeta();

  return (
    // Mobile : hauteur libre (min-h-screen) pour que le footer suive le contenu.
    // Desktop : hauteur fixe, nécessaire à l'accordéon de la page d'accueil.
    <div
      className={`duration-300s flex min-h-screen flex-col transition-colors md:h-screen`}
    >
      <Navbar />
      <main
        className={`relative flex-grow md:h-full ${
          isLight
            ? "bg-white text-editorial-black"
            : "bg-editorial-black text-white"
        }`}
      >
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
