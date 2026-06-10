import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Parishes", to: "/parishes" },
  { label: "Mass Times", to: "/mass-times" },
  { label: "News", to: "/news" },
  { label: "Events", to: "/events" },
  { label: "Contact", to: "/contact" },
];

const desktopLinkClass = ({ isActive }) =>
  `transition hover:text-blue-950 ${
    isActive ? "font-semibold text-blue-950" : "text-gray-700"
  }`;

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="bg-blue-950 text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex flex-col gap-1 sm:flex-row sm:justify-between">
          <p>Email: info@mannardiocese.lk</p>
          <p>Call: +94 XX XXX XXXX</p>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            <div>
              <h1 className="text-2xl font-bold text-blue-950">
                Catholic Diocese of Mannar
              </h1>
              <p className="text-sm text-gray-500">Faith | Unity | Service</p>
            </div>
          </Link>

          <ul className="hidden md:flex gap-6 font-medium">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={desktopLinkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="md:hidden rounded-md border border-gray-200 p-2 text-blue-950"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span className="block h-0.5 w-6 bg-current"></span>
            <span className="mt-1.5 block h-0.5 w-6 bg-current"></span>
            <span className="mt-1.5 block h-0.5 w-6 bg-current"></span>
          </button>
        </div>

        {isMenuOpen && (
          <ul className="mt-4 grid gap-2 border-t border-gray-100 pt-4 font-medium md:hidden">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 transition ${
                      isActive
                        ? "bg-blue-950 text-white"
                        : "text-gray-700 hover:bg-gray-100 hover:text-blue-950"
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
