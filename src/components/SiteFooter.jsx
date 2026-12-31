import React from "react";

function SiteFooter() {
  return (
    <footer className="site-footer page-width">
      <a className="footer-brand" href="#home">
        derick del rosario <span>· esarel</span>
      </a>
      <p className="eyebrow">© {new Date().getFullYear()} derick del rosario</p>
      <a className="eyebrow back-to-top" href="#home">back to top ↑</a>
    </footer>
  );
}

export default SiteFooter;
