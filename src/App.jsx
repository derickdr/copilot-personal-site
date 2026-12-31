import React from "react";
import BookingSection from "./components/BookingSection.jsx";
import CommunitySection from "./components/CommunitySection.jsx";
import GamingSection from "./components/GamingSection.jsx";
import IntroSection from "./components/IntroSection.jsx";
import NavBar from "./components/NavBar.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import WorkSection from "./components/WorkSection.jsx";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <IntroSection />
        <GamingSection />
        <WorkSection />
        <CommunitySection />
        <ProjectsSection />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
