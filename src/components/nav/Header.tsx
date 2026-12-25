import React from "react";
import Link from "next/link";
import NavLink from "./NavLink";
import HeaderMobile from "./HeaderMobile";
import { navLinks } from "@/constants/headerFooter";

const Header = () => {
  return (
    <header className="relative border-b border-line">
      <nav
        aria-label="Main navigation"
        className="hidden md:flex justify-between items-center pl-6"
      >
        <Link
          href="/"
          className="text-secondary hover:text-secondary-white transition-colors duration-200 py-4 pr-6 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-orange"
        >
          muhammad-ridho
        </Link>
        <div className="flex items-center">
          {navLinks.map(
            (link) => link !== "_contact-me" && <NavLink key={link} name={link} />
          )}
        </div>
        <NavLink name="_contact-me" />
      </nav>
      <HeaderMobile />
    </header>
  );
};

export default Header;
