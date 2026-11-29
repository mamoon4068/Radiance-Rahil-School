import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

// ============================================
// NAVIGATION LINKS
// ============================================

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Admissions", path: "/admissions" },
   { name: "Notices", path: "/notices&Event" },
  { name: "Co-curricular", path: "/co-curricular" },
  { name: "Curriculum", path: "/curriculum" },
  { name: "Contact", path: "/contact" },
 
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full max-lg:transform-gpu border-b border-gray-100 bg-white shadow-sm xl:bg-white/95 xl:backdrop-blur-md">

      {/* ====================================
          MAIN NAVBAR
      ==================================== */}

      <nav className="flex h-21.25 w-full items-center justify-between gap-2 px-4 sm:px-6 lg:px-5 xl:h-26.5 xl:gap-4 xl:px-8 2xl:px-12">

        {/* ====================================
            SCHOOL LOGO + SCHOOL NAME
        ==================================== */}

        <NavLink
          to="/"
          onClick={closeMenu}
          className="flex min-w-0 shrink-0 items-center gap-1.5"
        >
          <img
            src={import.meta.env.VITE_SCHOOL_LOGO_URL}
            alt="Radiance Rahil International School"
            className="h-14.5 w-14.5 shrink-0 object-contain"
          />

          <div className="min-w-0">
            <h1 className="text-[24px] font-bold leading-[1.2] tracking-tight text-[#102C50] max-[420px]:text-[18px]">
              Radiance Rahil
            </h1>

            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.6px] text-[#102C50] max-[420px]:text-[9px]">
              International School
            </p>
          </div>
        </NavLink>

        {/* ====================================
            DESKTOP NAVIGATION
        ==================================== */}

        <div className="hidden min-w-0 flex-1 items-center justify-center gap-2 lg:flex xl:gap-3 2xl:gap-6">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-2 text-[15px] font-semibold uppercase tracking-wide xl:text-[14px] 2xl:text-[16px] ${
                  isActive
                    ? "text-[#3975F6]"
                    : "text-[#102C50] hover:text-[#3975F6]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}

                  <span
                    className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#F2A900] ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* ====================================
            APPLY NOW - DESKTOP BUTTON
        ==================================== */}

        <NavLink
          to="/admissions"
          className="hidden shrink-0 items-center justify-center text-black gap-2 whitespace-nowrap rounded-lg bg-[#E9AA53] px-3 py-3 text-[14px] xl:px-4 font-bold shadow-md shadow-blue-500/20 hover:bg-[#f8f6f5] hover:shadow-lg lg:inline-flex 2xl:px-5 2xl:text-[15px]"
        >
          <span>Apply Now</span>

          <ArrowUpRight
            size={19}
            className="text-black"
          />
        </NavLink>

        {/* ====================================
            MOBILE MENU BUTTON
        ==================================== */}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-[#102C50] hover:border-[#ced8ed] hover:bg-blue-50 lg:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </nav>

      {/* ====================================
          MOBILE / TABLET NAVIGATION
      ==================================== */}

      <div
        id="mobile-navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`bg-white lg:hidden ${
          isOpen
            ? "border-t border-gray-100"
            : "hidden"
        }`}
      >
        <div className="flex flex-col gap-1 px-4 py-3 sm:px-6">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-md px-3 py-3 text-center text-[16px] font-semibold ${
                  isActive
                    ? "bg-blue-50 text-[#3975F6]"
                    : "text-[#102C50] hover:bg-gray-50 hover:text-[#e9eef8]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* APPLY NOW - MOBILE BUTTON */}

          <NavLink
            to="/admissions"
            onClick={closeMenu}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#E9AA53] px-5 py-3.5 text-[16px] font-bold text-black shadow-md hover:bg-[#102C50]"
          >
            Apply Now

            <ArrowUpRight
              size={20}
              className="text-[#F2A900]"
            />
          </NavLink>

        </div>
      </div>

    </header>
  );
};

export default Navbar;

