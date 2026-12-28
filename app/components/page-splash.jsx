"use client";

import { useEffect, useState } from "react";

const MINIMUM_DISPLAY_MS = 3000;

export default function PageSplash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let pageReady = document.readyState === "complete";
    let minimumTimePassed = false;

    const finishIfReady = () => {
      if (pageReady && minimumTimePassed) {
        setVisible(false);
      }
    };
    const handleLoad = () => {
      pageReady = true;
      finishIfReady();
    };

    if (!pageReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    const minimumTimer = window.setTimeout(() => {
      minimumTimePassed = true;
      finishIfReady();
    }, MINIMUM_DISPLAY_MS);

    return () => {
      window.removeEventListener("load", handleLoad);
      window.clearTimeout(minimumTimer);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      aria-label="Loading portfolio"
      aria-live="polite"
      role="status"
      className={`page-splash ${visible ? "page-splash--visible" : "page-splash--hidden"}`}
    >
      <div className="page-splash__ambient" />
      <svg className="page-splash__blueprint" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <defs>
          <pattern id="splash-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" stroke="#94a3b8" strokeOpacity=".08" strokeWidth="1" />
          </pattern>
          <radialGradient id="splash-mask">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="72%" stopColor="white" stopOpacity=".7" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="splash-fade"><rect width="600" height="600" fill="url(#splash-mask)" /></mask>
        </defs>
        <g mask="url(#splash-fade)">
          <rect width="600" height="600" fill="url(#splash-grid)" />
          <circle cx="300" cy="300" r="112" stroke="#7dd3fc" strokeOpacity=".12" />
          <circle className="page-splash__radar page-splash__radar--outer" cx="300" cy="300" r="174" stroke="#7dd3fc" strokeOpacity=".12" />
          <circle cx="300" cy="300" r="226" stroke="#7dd3fc" strokeOpacity=".08" />
          <g stroke="#2ef2c6" strokeOpacity=".22" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M235 235H190L165 210H112V178H70" /><path d="M365 235H410L435 210H488V178H530" />
            <path d="M235 365H190L165 390H112V422H70" /><path d="M365 365H410L435 390H488V422H530" />
            <path d="M300 232V170L278 148V96" /><path d="M300 368V430L322 452V504" />
            <path d="M232 300H165L143 278H96" /><path d="M368 300H435L457 322H504" />
          </g>
          <g fill="#2ef2c6" fillOpacity=".68">
            <circle cx="70" cy="178" r="3" /><circle cx="530" cy="178" r="3" />
            <circle cx="70" cy="422" r="3" /><circle cx="530" cy="422" r="3" />
            <circle cx="278" cy="96" r="3" /><circle cx="322" cy="504" r="3" />
            <circle cx="96" cy="278" r="3" /><circle cx="504" cy="322" r="3" />
          </g>
        </g>
      </svg>
      <div className="page-splash__content">
        <div className="page-splash__badge"><div className="page-splash__mark">LA</div></div>
        <div className="page-splash__track" aria-hidden="true"><span /></div>
        <p className="page-splash__status">Loading portfolio</p>
      </div>
    </div>
  );
}