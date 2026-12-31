import React from "react";

function PlayerStats({ stats }) {
  return (
    <dl className="intro__player-stats" aria-label="player statistics">
      {Object.entries(stats).map(([label, value]) => (
        <div className="intro__player-stat" key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default PlayerStats;
