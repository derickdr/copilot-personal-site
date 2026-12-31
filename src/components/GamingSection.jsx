import React from "react";
import ArrowIcon from "./ArrowIcon.jsx";

const volleyballEvents = [
  {
    date: "26/12/2026",
    title: "under 6ft annual tournament - injury & eliminated",
    details: "middle blocker · Swingers United · tier 3",
    venue: "harry jerome sports centre",
  },
  {
    date: "1/12/2026",
    title: "bcit intramurals - fall 2026 - 1st place",
    details: "substitute · 0% Tippers · rec division",
    venue: "bcit recreation centre",
  },
  {
    date: "1/12/2026",
    title: "bcit intramurals - fall 2026 - eliminated",
    details: "player · stRAnger balls · rec division",
    venue: "bcit recreation centre",
  },
];

const starcraftMatches = [
  {
    date: "aug 16, 2026",
    score: "The South Magyars 6 : 5 Sourdough Caliphate",
    result: "esarel 1 : 1 waffelz",
    event: "atp team league s5 · grand final · bo11",
  },
  {
    date: "aug 15, 2026",
    score: "The South Magyars 7 : 3 Zero Aggressive Options",
    result: "esarel 2 : 0 luolis",
    event: "atp team league s5 · semifinals · bo11",
  },
  {
    date: "aug 8, 2026",
    score: "The South Magyars 8 : 2 There Is No A in Krimpus",
    result: "esarel in reserve",
    event: "atp team league s5 · quarterfinals · bo11",
  },
  {
    date: "aug 8, 2026",
    score: "The South Magyars 6 : 4 The Cannon Council",
    result: "esarel in reserve",
    event: "atp team league s5 · playoffs · bo11",
  },
  {
    date: "jul 19, 2026",
    score: "The South Magyars 6 : 4 Weaboo Awebos",
    result: "esarel 1 : 1 franz",
    event: "atp team league s5 · group a · bo11",
  },
  {
    date: "jul 12, 2026",
    score: "The South Magyars 6 : 4 Pink Hair Star Maids",
    result: "esarel 1 : 1 harokku",
    event: "atp team league s5 · group a · bo11",
  },
  {
    date: "jul 5, 2026",
    score: "The South Magyars 6 : 4 V for Vitamin Deficiency",
    result: "esarel 0 : 2 xenodactyl",
    event: "atp team league s5 · group a · bo11",
  },
];

const twitchVods = [
  {
    date: "nov 22, 2026",
    title: "short tournament stream & some ladder — terrible mic stream",
    href: "https://www.twitch.tv/videos/2937495262",
    image: "https://static-cdn.jtvnw.net/cf_vods/d2nvs31859zcd8/1a6fc5cd2d2b60f6da96_esarel_320012879703_1795368218//thumb/thumb0-320x180.jpg",
  },
  {
    date: "nov 22, 2026",
    title: "placement matches & customs — no mic stream",
    href: "https://www.twitch.tv/videos/2936930783",
    image: "https://static-cdn.jtvnw.net/cf_vods/d2nvs31859zcd8/957a4d1f6401f8a566e5_esarel_320006215255_1795318005//thumb/thumb0-320x180.jpg",
  },
  {
    date: "may 18, 2024",
    title: "nations league: week 1 — canada vs. uk, division 3 game 2",
    href: "https://www.twitch.tv/videos/2148965620",
    image: "https://static-cdn.jtvnw.net/cf_vods/d1m7jfoe9zdc1j/3a972c74d24af275ab50_esarel_35072047616_4622602933//thumb/thumb2148965620-320x180.jpg",
  },
  {
    date: "may 18, 2024",
    title: "nations league: week 1 — canada vs. uk, division 3 game 1",
    href: "https://www.twitch.tv/videos/2148963581",
    image: "https://static-cdn.jtvnw.net/cf_vods/d1m7jfoe9zdc1j/de363e051bd69149245b_esarel_30517720938_5162347121//thumb/thumb2148963581-320x180.jpg",
  },
];

function GamingSection() {
  return (
    <section className="portal-section portal-section--gaming" id="gaming">
      <div className="portal-section__inner gaming-section__inner page-width">
        <div className="portal-section__heading">
          <p className="eyebrow">01 / gaming</p>
          <div className="gaming-section__title-row">
            <h2 id="gaming-heading">gaming</h2>
            <a className="gaming-section__fight" href="#book">
              fight <ArrowIcon />
            </a>
          </div>
          <p className="portal-section__subtitle">
            a moving man will meet his luck, and one that moves at high speed can get really lucky
          </p>
        </div>

        <div className="gaming-columns">
          <article className="gaming-column">
            <h3>volleyball</h3>
            <ul className="gaming-feed">
              {volleyballEvents.map((event) => (
                <li className="event-card" key={`${event.date}-${event.details}`}>
                  <time>{event.date}</time>
                  <h4>{event.title}</h4>
                  <p>{event.details}</p>
                  <p>{event.venue}</p>
                </li>
              ))}
            </ul>
          </article>

          <article className="gaming-column">
            <h3>starcraft</h3>
            <ul className="gaming-feed">
              {starcraftMatches.map((match) => (
                <li className="match-card" key={`${match.date}-${match.score}`}>
                  <time>{match.date}</time>
                  <h4>{match.score}</h4>
                  {match.result && <p>{match.result}</p>}
                  <p>{match.event}</p>
                </li>
              ))}
            </ul>
            <a className="gaming-column__more" href="https://liquipedia.net/starcraft2/Esarel" target="_blank" rel="noreferrer">
              more information <ArrowIcon />
            </a>
          </article>

          <article className="gaming-column">
            <h3>other</h3>
            <ul className="gaming-feed gaming-feed--vods">
              {twitchVods.map((vod) => (
                <li key={vod.href}>
                  <a className="vod-card" href={vod.href} target="_blank" rel="noreferrer">
                    <img src={vod.image} alt="" loading="lazy" />
                    <span className="vod-card__info">
                      <time>{vod.date}</time>
                      <span className="vod-card__title">{vod.title}</span>
                    </span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
            <a className="gaming-column__more" href="https://www.twitch.tv/esarel/videos" target="_blank" rel="noreferrer">
              all vods <ArrowIcon />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export default GamingSection;
