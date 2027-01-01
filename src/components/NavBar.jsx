import React from "react";

const sharedNavigationItems = [
  { label: "community", href: "#community" },
  { label: "projects", href: "#projects" },
  { label: "about", href: "#about" },
];

function NavBar({ activePersona, onPersonaChange }) {
  const selectedNavigationItem =
    activePersona === "esarel"
      ? { label: "gaming", href: "#gaming" }
      : { label: "work", href: "#work" };
  const navigationItems = [selectedNavigationItem, ...sharedNavigationItems];

  return (
    <header className="site-header">
      <nav className={`navbar navbar--${activePersona} page-width`} aria-label="main navigation">
        <div className="navbar__links">
          {navigationItems.map((item) => (
            <a className="navbar__section" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <div className="navbar__brand">
          <label
            className={`navbar__persona navbar__persona--derick${activePersona === "derick" ? " is-selected" : ""}`}
          >
            <input
              className="navbar__persona-radio"
              type="radio"
              name="site-persona"
              value="derick"
              checked={activePersona === "derick"}
              onChange={() => onPersonaChange("derick")}
            />
            <span>derick del rosario</span>
          </label>
          <a className="navbar__home" href="#home" aria-label="home">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3.5 10 12 3l8.5 7M5.5 9v11h13V9M9.5 20v-6h5v6" />
            </svg>
          </a>
          <label
            className={`navbar__persona navbar__persona--esarel${activePersona === "esarel" ? " is-selected" : ""}`}
          >
            <input
              className="navbar__persona-radio"
              type="radio"
              name="site-persona"
              value="esarel"
              checked={activePersona === "esarel"}
              onChange={() => onPersonaChange("esarel")}
            />
            <span>esarel</span>
          </label>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
