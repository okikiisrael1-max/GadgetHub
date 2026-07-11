
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const { user, admin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-lg font-semibold text-white shadow-md">
            G
          </span>
          <div className="leading-tight">
            <p className="text-lg font-semibold text-slate-900">GadgetHub</p>
            <p className="text-sm text-slate-500">Smart tech, simple living</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? "text-emerald-600" : "text-slate-600 hover:text-emerald-600"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {admin && (
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive ? "text-emerald-600" : "text-slate-600 hover:text-emerald-600"
                }`
              }
            >
              Dashboard
            </NavLink>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link to="/profile" className="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 sm:inline-flex">
                {user.displayName || "Profile"}
              </Link>
              <button
                onClick={() => void logout()}
                className="inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-600 md:inline-flex"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="hidden rounded-full bg-emerald-500 px-4 py-2 text-sm md:inline-flex font-semibold text-white shadow-sm transition hover:bg-emerald-600"
              >
                Sign Up
              </Link>
            </>
          )}

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-700 md:hidden"
          >
            <span className="text-xl">☰</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-sm md:hidden sm:px-6">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-2xl px-3 py-2 text-sm font-medium transition ${
                    isActive ? "bg-emerald-50 text-emerald-600" : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {admin && (
              <NavLink
                to="/dashboard"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-2xl px-3 py-2 text-sm font-medium transition ${
                    isActive ? "bg-emerald-50 text-emerald-600" : "text-slate-700 hover:bg-slate-100"
                  }`
                }
              >
                Dashboard
              </NavLink>
            )}
            {user ? (
              <>
                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-2xl px-3 py-2 text-sm font-medium transition ${
                      isActive ? "bg-emerald-50 text-emerald-600" : "text-slate-700 hover:bg-slate-100"
                    }`
                  }
                >
                  Profile
                </NavLink>
                <button
                  onClick={() => {
                    closeMenu();
                    void logout();
                  }}
                  className="rounded-2xl bg-slate-900 px-3 py-2 text-left text-sm font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-2xl px-3 py-2 text-sm font-medium transition ${
                      isActive ? "bg-emerald-50 text-emerald-600" : "text-slate-700 hover:bg-slate-100"
                    }`
                  }
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={closeMenu}
                  className="rounded-2xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-white"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;