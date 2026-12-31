import React, { useState } from "react";

function IntroCard({ onFightClick }) {
  const [isFlipped, setIsFlipped] = useState(false);

  function flipCard() {
    setIsFlipped((flipped) => !flipped);
  }

  function showBookTime() {
    setIsFlipped(false);
    onFightClick();
  }

  return (
    <div className="intro-card">
      <button
        className="intro-card__flip-trigger"
        type="button"
        aria-label={isFlipped ? "show derick del rosario side" : "show esarel side"}
        aria-pressed={isFlipped}
        onClick={flipCard}
      />
      <div className={`intro-card__inner${isFlipped ? " is-flipped" : ""}`}>
        <article className="intro-card__face intro-card__face--derick" aria-hidden={isFlipped} inert={isFlipped}>
          <div className="intro-card__panel">
            <h1 className="intro-card__name">
              <a className="intro-card__name-link" href="#work">
                derick <span>del rosario</span>
              </a>
            </h1>
            <a className="intro-card__cta intro-card__cta--book" href="#book" id="book-a-time">
              book a time <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>

        <article className="intro-card__face intro-card__face--esarel" aria-hidden={!isFlipped} inert={!isFlipped}>
          <div className="intro-card__panel">
            <h1 className="intro-card__name">
              <a className="intro-card__name-link" href="#gaming">
                esarel
              </a>
            </h1>
            <button className="intro-card__cta intro-card__cta--fight" type="button" onClick={showBookTime}>
              fight <span aria-hidden="true">↗</span>
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

export default IntroCard;
