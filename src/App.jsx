import React, { useState } from "react";
import AboutSection from "./components/AboutSection.jsx";
import BookingSection from "./components/BookingSection.jsx";
import CommunitySection from "./components/CommunitySection.jsx";
import GamingSection from "./components/GamingSection.jsx";
import IntroSection from "./components/IntroSection.jsx";
import NavBar from "./components/NavBar.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import WorkSection from "./components/WorkSection.jsx";

function App() {
  const [persona, setPersona] = useState("derick");

  return (
    <>
      <NavBar activePersona={persona} onPersonaChange={setPersona} />
      <main>
        <IntroSection persona={persona} />
        {persona === "esarel" ? <GamingSection /> : <WorkSection />}
        <CommunitySection />
        <ProjectsSection />
        <AboutSection persona={persona} />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
