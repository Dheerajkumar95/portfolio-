import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { CV_URL } from "../constants";

const links = [
  ["Apps", "#apps"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="#top" className="font-display text-lg font-bold">
          Dheeraj Kumar
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-mist hover:text-white">
              {label}
            </a>
          ))}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-marigold hover:text-white"
          >
            Download CV
          </a>
        </div>
        <button
          type="button"
          className="-mr-2 p-2 text-2xl md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
      {open && (
        <div className="wrap flex flex-col border-t border-line pb-4 md:hidden">
          {[...links, ["Download CV", CV_URL]].map(([label, href]) => (
            <a
              key={href}
              href={href}
              target={href.startsWith("#") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="py-3 text-lg"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
