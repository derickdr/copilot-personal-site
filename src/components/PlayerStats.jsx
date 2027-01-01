import React from "react";

const playerStats = {
  height: "178 cm / 5'10\"",
  wingspan: "182 cm / 6'",
  "shoe size": "us 9.5 / eu 42",
  touch: "310 cm / 10'2\"",
  temperament: "fiery",
  strengths: "unstoppable",
  weaknesses: "distractable",
};

function PlayerStats() {
  return (
    <dl className="intro__stats intro__player-stats" aria-label="player statistics">
      {Object.entries(playerStats).map(([label, value]) => (
        <div className="intro__stat" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default PlayerStats;
