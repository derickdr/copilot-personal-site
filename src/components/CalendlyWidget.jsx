import React from "react";
import { useEffect } from "react";

const calendlyScriptUrl = "https://assets.calendly.com/assets/external/widget.js";
const calendlyUrl =
  "https://calendly.com/esarel?background_color=262628&text_color=ffffff&primary_color=fdd5df";

function CalendlyWidget() {
  useEffect(() => {
    if (document.querySelector(`script[src="${calendlyScriptUrl}"]`)) {
      return;
    }

    const script = document.createElement("script");
    script.src = calendlyScriptUrl;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="calendly-frame">
      <div
        className="calendly-inline-widget"
        data-url={calendlyUrl}
        title="book a time with derick del rosario"
      />
    </div>
  );
}

export default CalendlyWidget;
