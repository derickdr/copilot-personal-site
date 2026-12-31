import React from "react";
import BookingSection from "./components/BookingSection.jsx";
import CommunitySection from "./components/CommunitySection.jsx";
import GamingSection from "./components/GamingSection.jsx";
import IntroSection from "./components/IntroSection.jsx";
import NavBar from "./components/NavBar.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import WorkSection from "./components/WorkSection.jsx";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <IntroSection />
        <BookingSection />
        <GamingSection />
        <WorkSection />
        <CommunitySection />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;
