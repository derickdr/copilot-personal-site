import React from "react";
import GamerStats from "./GamerStats.jsx";
import PlayerStats from "./PlayerStats.jsx";

function IntroSection({ persona }) {
  return (
    <section className="intro" id="home">
      <div className="intro__stage page-width">
        <img
          className="intro__coach"
          src="/images/coach-full-body.png"
          alt=""
          aria-hidden="true"
        />
        <div className="intro__details">
          <div className="intro__identity">
            <h1 className={`intro__hero-name${persona === "esarel" ? " intro__hero-name--esarel" : ""}`}>
              {persona === "esarel" ? "esarel" : <>derick <span>del rosario</span></>}
            </h1>
            <p className="intro__pronouns">
              {persona === "esarel" ? "pronouns: phasing mode / transport mode" : "pronouns: he / him"}
            </p>
          </div>
          {persona === "esarel" ? <GamerStats /> : <PlayerStats />}
        </div>
      </div>
    </section>
  );
}

export default IntroSection;
