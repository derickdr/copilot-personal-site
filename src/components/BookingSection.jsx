import React from "react";
import CalendlyWidget from "./CalendlyWidget.jsx";

function BookingSection() {
  return (
    <section className="booking-section" id="book">
      <div className="booking-layout page-width">
        <div className="booking-copy">
          <p className="eyebrow">booking open for important things</p>
          <h2>
            let&apos;s get stuff
            <br />
            <span>moving</span>
          </h2>
          <p>pick a time that works for you</p>
        </div>
        <CalendlyWidget />
      </div>
    </section>
  );
}

export default BookingSection;
