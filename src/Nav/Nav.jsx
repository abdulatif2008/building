import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

const navLinks = [
  { name: "Bosh sahifa", path: "/" },
  { name: "Kompaniya haqida", path: "/about" },
  { name: "Obyektlar", path: "/projects" },
  { name: "Yangiliklar", path: "/news" },
  { name: "Aloqa", path: "/contact" },
];

const linkBase =
  "relative font-medium transition";

const getTextClass = (isActive) =>
  isActive
    ? "text-[#1E3A8A]"
    : "text-gray-500 hover:text-[#1E3A8A]";

const getUnderlineClass = (isActive) =>
  `absolute left-0 -bottom-1 h-[2px] bg-[#1E3A8A] transition-all duration-300 ${
    isActive ? "w-full" : "w-0"
  }`;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-4 sm:h-[80px]">
        <Link
          to="/"
          onClick={closeMenu}
          className="text-sm font-bold leading-tight text-[#1E3A8A] sm:text-lg"
        >
          <p>YAGONA BUYURTMACHI</p>
          <p>HIZMATI I.K.D.M</p>
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkBase}
            >
              {({ isActive }) => (
                <>
                  <span className={getTextClass(isActive)}>{link.name}</span>
                  <span className={getUnderlineClass(isActive)} />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <NavLink
            to="/contact"
            className="rounded-lg bg-[#1E3A8A] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#162d6b]"
          >
            BOG'LANISH
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-[#1E3A8A] transition hover:bg-[#f3f6fb] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <HiOutlineXMark className="text-[28px]" />
          ) : (
            <HiOutlineBars3 className="text-[28px]" />
          )}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-gray-200 bg-white transition-all duration-300 lg:hidden ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-4 py-4">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-b border-gray-100 py-3 text-sm font-medium transition ${
                    isActive
                      ? "text-[#1E3A8A]"
                      : "text-gray-600 hover:text-[#1E3A8A]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#1E3A8A] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#162d6b]"
            >
              BOG'LANISH
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;