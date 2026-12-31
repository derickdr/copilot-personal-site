import React from "react";

const portrait = "/images/linkedin-headshot.jpg";

function WorkSection() {
  return (
    <section className="portal-section portal-section--work" id="work">
      <div className="portal-section__inner work-section__inner page-width">
        <div className="portal-section__heading">
          <p className="eyebrow">02 / work</p>
          <h2 id="work-heading">work</h2>
          <p className="portal-section__subtitle">haha</p>
        </div>
        <a
          className="id-card"
          href="https://www.linkedin.com/in/derickdr/"
          target="_blank"
          rel="noreferrer"
          aria-label="linkedin profile id card"
        >
          <span className="id-card__details" aria-hidden="true">
            <span className="id-card__label">id card</span>
            <span className="id-card__line id-card__line--long" />
            <span className="id-card__line" />
            <span className="id-card__line id-card__line--short" />
          </span>
          <img src={portrait} alt="derick del rosario" loading="lazy" />
        </a>
      </div>
    </section>
  );
}

export default WorkSection;
