import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ThemeContext } from "../components/context/themeContext";
import { useContext } from "react";

const Layout = () => {
  const { theme } = useContext(ThemeContext);
  const isLight = theme === "light";

  return (
    <div className={`duration-300s flex h-screen flex-col transition-colors`}>
      <Navbar />
      <main
        className={`relative h-full flex-grow ${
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
