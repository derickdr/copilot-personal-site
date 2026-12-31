import React, { useEffect, useRef, useState } from "react";

function IntroSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const [isAliasPhase, setIsAliasPhase] = useState(false);

  useEffect(() => {
    function updatePhase() {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;

      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollableDistance = section.offsetHeight - stage.offsetHeight;
      setIsAliasPhase(window.scrollY - sectionTop >= scrollableDistance / 2);
    }

    updatePhase();
    window.addEventListener("scroll", updatePhase, { passive: true });
    window.addEventListener("resize", updatePhase);
    return () => {
      window.removeEventListener("scroll", updatePhase);
      window.removeEventListener("resize", updatePhase);
    };
  }, []);

  return (
    <section
      className={`intro${isAliasPhase ? " intro--alias" : ""}`}
      id="home"
      ref={sectionRef}
    >
      <div className="intro__stage page-width" ref={stageRef}>
        <h1 className="intro__name">
          {isAliasPhase ? (
            <span className="intro__highlight">esarel</span>
          ) : (
            <>
              derick <span className="intro__highlight">del rosario</span>
            </>
          )}
        </h1>
      </div>
    </section>
  );
}

export default IntroSection;
