import React from "react";
import GamerStats from "./GamerStats.jsx";
import PlayerStats from "./PlayerStats.jsx";

function AboutSection({ persona }) {
  return (
    <section className="portal-section portal-section--about" id="about" aria-labelledby="about-heading">
      <div className="portal-section__inner about-section__inner page-width">
        <div className="portal-section__heading">
          <p className="eyebrow">05 / about</p>
          <h2 id="about-heading">about</h2>
        </div>
        <div className="about-section__profile">
          {persona === "esarel" ? <GamerStats /> : <PlayerStats />}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
