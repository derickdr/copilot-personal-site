import React, { useState } from "react";
import ArrowIcon from "./ArrowIcon.jsx";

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

function GiftCarousel() {
  const [activePhoto, setActivePhoto] = useState(0);
  const photo = gratitudePhotos[activePhoto];

  function showPhoto(direction) {
    setActivePhoto((index) => (index + direction + gratitudePhotos.length) % gratitudePhotos.length);
  }

  return (
    <div className="gratitude-carousel" aria-label="gift of gratitude instagram preview">
      <a className="gratitude-carousel__image-link" href={photo.href} target="_blank" rel="noreferrer">
        <img src={photo.src} alt={photo.alt} />
      </a>
      <div className="gratitude-carousel__controls">
        <button type="button" aria-label="previous photo" onClick={() => showPhoto(-1)}>←</button>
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
        <button type="button" aria-label="next photo" onClick={() => showPhoto(1)}>→</button>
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
              <a href="https://www.instagram.com/giftofgratitudecanada/" target="_blank" rel="noreferrer">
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

export default CommunitySection;
