import { Facebook, Github, Linkedin } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="flex justify-between items-center text-secondary">
        <div className="flex items-center">
          <span className="border-r border-line py-4 px-6 md:block hidden">
            find me in:
          </span>
          <a
            href="https://www.linkedin.com/in/muhammad-ridho-81890720a/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="border-r border-line py-4 px-4 block hover:bg-[#1e2d3d74] hover:text-secondary-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-orange"
          >
            <Linkedin size={18} aria-hidden="true" />
          </a>
          <a
            href="https://facebook.com/tembemzo"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook profile"
            className="border-r border-line py-4 px-4 block hover:bg-[#1e2d3d74] hover:text-secondary-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-orange"
          >
            <Facebook size={18} aria-hidden="true" />
          </a>
        </div>
        <div>
          <a
            href="https://github.com/edo6661"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile (@edo6661)"
            className="border-l border-line py-4 px-4 hover:bg-[#1e2d3d74] hover:text-secondary-white transition-colors duration-200 flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-orange"
          >
            <span>@edo6661</span>
            <Github size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
