import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Logo from "../../assets/images/cropped-cropped-logo_1.png";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Diaspora", to: "/diaspora" },
  { label: "Team", to: "/team" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <div className="utility-details">
            <a href="tel:+233302524020"><Phone size={14} /> +233 302 524 020</a>
            <a href="mailto:info.mybftservices@gmail.com"><Mail size={14} /> info.mybftservices@gmail.com</a>
            <span><MapPin size={14} /> Madina, Accra</span>
          </div>
          <span className="utility-hours">Here to help, 24/7</span>
        </div>
      </div>

      <nav className="main-nav" aria-label="Main navigation">
        <div className="site-container nav-inner">
          <Link to="/" className="brand-link" aria-label="BFT Car Rental and Estate Services home" onClick={closeMenu}>
            <img src={Logo} alt="BFT Car Rental & Estate Services" />
          </Link>

          <div className="desktop-nav-links">
            {links.map(({ label, to, end }) => (
              <NavLink key={label} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
                {label}
              </NavLink>
            ))}
            <NavLink to="/sales" className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}>
              Property sales
            </NavLink>
          </div>

          <Link to="/contact" className="nav-cta">
            <span>Let&apos;s talk</span><ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <>
            <button className="mobile-menu-backdrop" aria-label="Close navigation menu" onClick={closeMenu} />
            <div className="mobile-navigation" id="mobile-navigation">
              <p className="mobile-nav-eyebrow">Explore BFT</p>
              {links.map(({ label, to, end }) => (
                <NavLink key={label} to={to} end={end} onClick={closeMenu} className={({ isActive }) => `mobile-nav-link${isActive ? " is-active" : ""}`}>
                  {label}<ArrowUpRight size={17} />
                </NavLink>
              ))}
              <NavLink to="/sales" onClick={closeMenu} className={({ isActive }) => `mobile-nav-link${isActive ? " is-active" : ""}`}>
                Property sales<ArrowUpRight size={17} />
              </NavLink>
              <NavLink to="/contact" onClick={closeMenu} className="mobile-nav-contact">Talk to our team</NavLink>
              <div className="mobile-nav-contact-details">
                <a href="tel:+233302524020"><Phone size={15} /> +233 302 524 020</a>
                <a href="mailto:info.mybftservices@gmail.com"><Mail size={15} /> Email BFT</a>
              </div>
            </div>
          </>
        )}
      </nav>
    </header>
  );
}
