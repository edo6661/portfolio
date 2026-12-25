"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface NavLinkProps {
  name: string;
}

function getNavHref(name: string): string {
  const slug = name.replace("_", "");
  return slug === "home" ? "/" : `/${slug}`;
}

function isNavActive(pathname: string, name: string): boolean {
  const slug = name.replace("_", "");
  if (pathname === "/") {
    return slug === "home";
  }
  return pathname.includes(slug);
}

const NavLink = ({ name }: NavLinkProps) => {
  const pathname = usePathname();
  const slug = name.replace("_", "");
  const active = isNavActive(pathname, name);
  const activePathStyle = active ? "text-secondary-white" : "text-secondary";
  const lastLink = slug === "projects";

  return (
    <Link
      href={getNavHref(name)}
      aria-current={active ? "page" : undefined}
      className={`${activePathStyle} py-4 px-6 relative hover:bg-[#1e2d3d74] hover:text-secondary-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-orange`}
    >
      <span>{name}</span>
      <div className="absolute left-0 bottom-0 top-0 w-px bg-line" />
      {lastLink && (
        <div className="absolute right-0 bottom-0 top-0 w-px bg-line" />
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            layoutId="underline"
            className="absolute bottom-0 left-px right-0 bg-accent-orange h-0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </Link>
  );
};

export default NavLink;

export const NavLinkFooter = ({ name }: NavLinkProps) => {
  const pathname = usePathname();
  const active = isNavActive(pathname, name);
  const activePathStyle = active
    ? "text-secondary-white bg-[#1e2d3d33]"
    : "text-secondary";

  return (
    <Link
      href={getNavHref(name)}
      aria-current={active ? "page" : undefined}
      className={`px-6 py-4 border-b border-line last:border-b-0 w-full ${activePathStyle} hover:bg-[#1e2d3d74] hover:text-secondary-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-orange`}
    >
      {name}
    </Link>
  );
};
