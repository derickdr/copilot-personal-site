import React from "react";

function ProjectsSection() {
  return (
    <section className="portal-section portal-section--projects" id="projects" aria-labelledby="projects-heading">
      <div className="portal-section__inner projects-section__inner page-width">
        <div className="portal-section__heading">
          <p className="eyebrow">04 / projects</p>
          <h2 id="projects-heading">projects</h2>
        </div>
        <div className="projects-changelog" aria-label="project changelog">
          <ul>
            <li>Gift of Gratitude rebuild</li>
            <li>School House Childcare</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
