"use client";

import { navLinks } from "@/constants/headerFooter";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { NavLinkFooter } from "./NavLink";
import { usePathname } from "next/navigation";

const HeaderMobile = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className="flex items-center justify-between md:hidden text-secondary py-3.5 px-6 relative z-50">
        <Link
          href="/"
          className="text-secondary hover:text-secondary-white transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange"
        >
          muhammad-ridho
        </Link>
        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
          className="p-1.5 -mr-1.5 rounded-sm hover:text-secondary-white hover:bg-[#1e2d3d74] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-orange"
        >
          {isOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="md:hidden bg-primary-dark text-secondary border-t border-b border-line absolute top-full left-0 right-0 z-50 shadow-xl"
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {navLinks.map((navLink) => (
                <NavLinkFooter key={navLink} name={navLink} />
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeaderMobile;
