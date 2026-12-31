import React from "react";

const navigationItems = [
  { label: "gaming", href: "#gaming" },
  { label: "work", href: "#work" },
  { label: "community", href: "#community" },
];

function NavBar() {
  return (
    <header className="site-header">
      <nav className="navbar page-width" aria-label="main navigation">
        <a className="navbar__brand" href="#home" aria-label="derick del rosario, home">
          <span>derick del rosario</span>
          <span className="navbar__alias">esarel</span>
        </a>
        <div className="navbar__links">
          {navigationItems.map((item) => (
            <a className="navbar__section" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
          <a className="navbar__book" href="#book">book a time <span aria-hidden="true">↗</span></a>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
