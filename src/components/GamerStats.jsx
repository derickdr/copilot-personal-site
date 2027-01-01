import React from "react";

const gamerStats = [
  { label: "race", value: "protoss" },
  { label: "home", value: "canada (na west)" },
  { label: "max mmr", value: "4492" },
  {
    label: "team",
    value: "platinum heroes",
    href: "https://liquipedia.net/starcraft2/Platinum_Heroes",
  },
  { label: "kbd", value: "kbd8x mkii" },
  { label: "mouse", value: "logitech g502x / g903 hero" },
  { label: "strengths", value: "early - early mid-game | navigation mechanics, information processing speed" },
  { label: "weaknesses", value: "later middle-game, late-game | decisionmaking, precise combat control" },
];

function GamerStats() {
  return (
    <dl className="intro__stats intro__gamer-stats" aria-label="gamer statistics">
      {gamerStats.map(({ label, value, href }) => (
        <div className="intro__stat" key={label}>
          <dt>{label}</dt>
          <dd>
            {href ? (
              <a href={href} target="_blank" rel="noreferrer">
                {value}
              </a>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default GamerStats;
