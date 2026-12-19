"use client";

import { usePageReveal } from "@/hooks/usePageReveal";

export default function Preloader() {
  usePageReveal();

  return (
    <div className="preloader-wrap" data-centerline="Loading">
      <div id="text-container">
        <div className="word">Optimising awesomeness. Almost there!</div>
        <div className="word">Plotting something creatively brilliant.</div>
        <div className="word">Your next favourite digital experience loading.</div>
      </div>

      <div className="spinning-plus"></div>
      <div className="trackbar"></div>
      <div className="loadbar"></div>
      <div className="percentage-wrapper">
        <div className="percentage" id="precent">0</div>
      </div>
      <div className="percentage-intro">Please wait, content is loading</div>
    </div>
  );
}
