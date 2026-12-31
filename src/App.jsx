import React, { useEffect, useRef, useState } from "react";
import CalendlyWidget from "./components/CalendlyWidget.jsx";
import NavBar from "./components/NavBar.jsx";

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
    image:
      "https://static-cdn.jtvnw.net/cf_vods/d2nvs31859zcd8/1a6fc5cd2d2b60f6da96_esarel_320012879703_1795368218//thumb/thumb0-320x180.jpg",
  },
  {
    date: "nov 22, 2026",
    title: "placement matches & customs — no mic stream",
    href: "https://www.twitch.tv/videos/2936930783",
    image:
      "https://static-cdn.jtvnw.net/cf_vods/d2nvs31859zcd8/957a4d1f6401f8a566e5_esarel_320006215255_1795318005//thumb/thumb0-320x180.jpg",
  },
  {
    date: "may 18, 2024",
    title: "nations league: week 1 — canada vs. uk, division 3 game 2",
    href: "https://www.twitch.tv/videos/2148965620",
    image:
      "https://static-cdn.jtvnw.net/cf_vods/d1m7jfoe9zdc1j/3a972c74d24af275ab50_esarel_35072047616_4622602933//thumb/thumb2148965620-320x180.jpg",
  },
  {
    date: "may 18, 2024",
    title: "nations league: week 1 — canada vs. uk, division 3 game 1",
    href: "https://www.twitch.tv/videos/2148963581",
    image:
      "https://static-cdn.jtvnw.net/cf_vods/d1m7jfoe9zdc1j/de363e051bd69149245b_esarel_30517720938_5162347121//thumb/thumb2148963581-320x180.jpg",
  },
];

const gratitudePhotos = [
  {
    src: "/gift-of-gratitude/post-1.jpg",
    href: "https://www.instagram.com/giftofgratitudecanada/p/C8Epu_iRkhn/",
    alt: "gift of gratitude instagram post from june 11, 2024",
  },
  {
    src: "/gift-of-gratitude/post-2.jpg",
    href: "https://www.instagram.com/giftofgratitudecanada/p/C8AsuRpy56Y/",
    alt: "gift of gratitude instagram post from june 9, 2024",
  },
  {
    src: "/gift-of-gratitude/post-3.jpg",
    href: "https://www.instagram.com/giftofgratitudecanada/p/C8AVkVlS1E3/",
    alt: "gift of gratitude instagram post from june 9, 2024",
  },
];

const portrait = "/images/linkedin-headshot.jpg";

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function GamingSection() {
  return (
    <section className="portal-section portal-section--gaming" id="gaming">
      <div className="portal-section__inner gaming-section__inner page-width">
        <div className="portal-section__heading">
          <p className="eyebrow">01 / gaming</p>
          <h2 id="gaming-heading">gaming</h2>
          <p className="portal-section__subtitle">
            a moving man will meet his luck, and one that enjoys speed can get really lucky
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
            <a
              className="gaming-column__more"
              href="https://liquipedia.net/starcraft2/Esarel"
              target="_blank"
              rel="noreferrer"
            >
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
            <a
              className="gaming-column__more"
              href="https://www.twitch.tv/esarel/videos"
              target="_blank"
              rel="noreferrer"
            >
              all vods <ArrowIcon />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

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

function GiftCarousel() {
  const [activePhoto, setActivePhoto] = useState(0);
  const photo = gratitudePhotos[activePhoto];

  function showPhoto(direction) {
    setActivePhoto((index) => (index + direction + gratitudePhotos.length) % gratitudePhotos.length);
  }

  return (
    <div className="gratitude-carousel" aria-label="gift of gratitude instagram preview">
      <a
        className="gratitude-carousel__image-link"
        href={photo.href}
        target="_blank"
        rel="noreferrer"
      >
        <img src={photo.src} alt={photo.alt} />
      </a>
      <div className="gratitude-carousel__controls">
        <button type="button" aria-label="previous photo" onClick={() => showPhoto(-1)}>
          ←
        </button>
        <div className="gratitude-carousel__dots" aria-label="choose photo">
          {gratitudePhotos.map((item, index) => (
            <button
              type="button"
              className={index === activePhoto ? "is-active" : ""}
              aria-label={`show photo ${index + 1}`}
              aria-pressed={index === activePhoto}
              key={item.src}
              onClick={() => setActivePhoto(index)}
            />
          ))}
        </div>
        <span aria-live="polite">{activePhoto + 1} / {gratitudePhotos.length}</span>
        <button type="button" aria-label="next photo" onClick={() => showPhoto(1)}>
          →
        </button>
      </div>
    </div>
  );
}

function CommunitySection() {
  return (
    <section className="portal-section portal-section--community" id="community">
      <div className="portal-section__inner community-section__inner page-width">
        <div className="portal-section__heading">
          <p className="eyebrow">03 / community</p>
          <h2 id="community-heading">community</h2>
          <p className="portal-section__subtitle">
            community is where we can all gather together, build each other up, and give our thanks face to face
          </p>
        </div>

        <article className="gratitude-feature">
          <div className="gratitude-feature__copy">
            <h3>Gift of Gratitude</h3>
            <p>
              an initiative started by friends to spread holiday cheer and say thanks in the most
              homely way we could think of — thanking our transit operators with gifts from the
              communities they serve on christmas day
            </p>
            <div className="gratitude-feature__links">
              <a href="https://giftofgratitude.ca" target="_blank" rel="noreferrer">
                giftofgratitude.ca <ArrowIcon />
              </a>
              <a
                href="https://www.instagram.com/giftofgratitudecanada/"
                target="_blank"
                rel="noreferrer"
              >
                instagram <ArrowIcon />
              </a>
            </div>
          </div>
          <GiftCarousel />
        </article>
      </div>
    </section>
  );
}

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

function App() {
  return (
    <>
      <NavBar />
      <main>
        <IntroSection />

        <section className="booking-section" id="book">
          <div className="booking-layout page-width">
            <div className="booking-copy">
              <p className="eyebrow">booking open for important things</p>
              <h2>let's get stuff<br /><span>moving</span></h2>
              <p>pick a time that works for you</p>
            </div>
            <CalendlyWidget />
          </div>
        </section>

        <GamingSection />
        <WorkSection />
        <CommunitySection />
      </main>
      <footer className="site-footer page-width">
        <a className="footer-brand" href="#home">derick del rosario <span>· esarel</span></a>
        <p className="eyebrow">© {new Date().getFullYear()} derick del rosario</p>
        <a className="eyebrow back-to-top" href="#home">back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
