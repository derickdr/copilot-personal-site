import React, { useRef } from "react";
import IntroCard from "./IntroCard.jsx";
import PlayerStats from "./PlayerStats.jsx";

const playerStats = {
  height: "178 cm / 5'10\"",
  wingspan: "182 cm / 6'",
  "shoe size": "us 9.5 / eu 42",
  touch: "310 cm / 10'2\"",
  temperament: "fiery",
  strengths: "unstoppable",
  weaknesses: "distractable",
};

function IntroSection() {
  const sectionRef = useRef(null);

  function scrollToBookTime() {
    const section = sectionRef.current;
    if (!section) return;

    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: sectionTop, behavior: "smooth" });
  }

  return (
    <section className="intro" id="home" ref={sectionRef}>
      <div className="intro__stage page-width">
        <img
          className="intro__coach"
          src="/images/coach-full-body.png"
          alt=""
          aria-hidden="true"
        />
        <div className="intro__details">
          <PlayerStats stats={playerStats} />
          <IntroCard onFightClick={scrollToBookTime} />
        </div>
      </div>
    </section>
  );
}

export default IntroSection;
