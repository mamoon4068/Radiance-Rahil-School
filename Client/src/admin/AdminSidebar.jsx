import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  BellRing,
  CalendarDays,
  ClipboardList,
  Globe,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";

const filters = [
  { value: "all", label: "All Updates", icon: LayoutDashboard },
  { value: "event", label: "Events", icon: CalendarDays },
  { value: "notice", label: "Notices", icon: BellRing },
];

const AdminSidebar = ({ activeFilter, onFilterChange }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const closeMenu = () => setIsOpen(false);

  const logout = () => {
    sessionStorage.removeItem("adminToken");
    navigate("/admin/login", { replace: true });
    closeMenu();
  };

  const selectFilter = (value) => {
    if (onFilterChange) {
      onFilterChange(value);
    } else {
      navigate("/admin/notices-events", { state: { filter: value } });
    }

    closeMenu();
  };

  return (
    <aside className="sticky top-0 z-40 w-full bg-[#0B2340] text-white lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5 lg:px-5 lg:py-5">
        <div className="flex items-center gap-3">
          <ShieldCheck className="shrink-0 text-[#F4BD50]" size={30} />
          <div>
            <h1 className="font-bold">School Admin</h1>
            <p className="text-xs text-slate-300">Radiance Rahil</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close admin navigation" : "Open admin navigation"}
          aria-expanded={isOpen}
          aria-controls="admin-primary-navigation"
          className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-sm font-semibold hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <X size={19} /> : <Menu size={19} />}
          <span>{isOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      <div
        id="admin-primary-navigation"
        className={`${isOpen ? "block" : "hidden"} border-t border-white/10 pb-3 lg:block lg:flex-1 lg:border-0 lg:pb-5`}
      >
        <nav aria-label="Admin navigation" className="flex flex-col gap-1 px-3 pt-3 lg:px-4 lg:pt-2">
          {filters.map(({ value, label, icon: Icon }) => (
            <NavLink
              key={value}
              to="/admin/notices-events"
              state={{ filter: value }}
              onClick={(event) => {
                if (onFilterChange) {
                  event.preventDefault();
                  selectFilter(value);
                } else {
                  closeMenu();
                }
              }}
              className={() => {
                const selected = activeFilter !== undefined
                  ? activeFilter === value
                  : pathname === "/admin/notices-events" && value === "all";

                return `flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                  selected
                    ? "bg-[#F4BD50] text-[#0B2340]"
                    : "text-white hover:bg-white/10"
                }`;
              }}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}

          <NavLink
            to="/admin/admissionenquiries"
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
                isActive ? "bg-[#F4BD50] text-[#0B2340]" : "text-white hover:bg-white/10"
              }`
            }
          >
            <ClipboardList size={18} />
            Admission Enquiries
          </NavLink>

          <NavLink
            to="/admin/ticker"
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
                isActive ? "bg-[#F4BD50] text-[#0B2340]" : "text-white hover:bg-white/10"
              }`
            }
          >
            <Megaphone size={18} />
            Ticker Bar
          </NavLink>

          <NavLink
            to="/notices&Event"
            onClick={closeMenu}
            className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm text-white transition hover:bg-white/10"
          >
            <Globe size={18} />
            View website
          </NavLink>

          <button
            type="button"
            onClick={logout}
            className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-white transition hover:bg-white/10"
          >
            <LogOut size={18} />
            Logout
          </button>
        </nav>
      </div>
    </aside>
  );
};

export default AdminSidebar;
