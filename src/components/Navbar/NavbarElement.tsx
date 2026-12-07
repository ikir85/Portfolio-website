import { NavLink } from "react-router-dom";

interface Props {
  href: string;
  name: string;
}

export const NavbarElement = ({ href, name }: Props) => {
  return (
    <NavLink
      to={href}
      className={({ isActive }) =>
        `nav-link ${
          isActive
            ? "nav-link-active text-accent"
            : "dark:text-white text-editorial-black hover:text-accent"
        }`
      }
    >
      {name}
    </NavLink>
  );
};
