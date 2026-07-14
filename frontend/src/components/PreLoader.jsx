import React, { useEffect, useState } from "react";

const messages = [
  "Watering the mango orchards...",
  "Selecting the sweetest Kesars...",
  "Plucking fresh Alphonso...",
  "Checking sweetness levels...",
  "Packing fresh from Rajan Farm...",
  "Loading sweet goodness..."
];

function PreLoader() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="loader-container">
      <div className="mango-wrapper">
        {/* Glow behind the mango */}
        <div className="mango-glow"></div>

        {/* Green/Orange spinning progress ring */}
        <div className="spinner-ring"></div>

        {/* Custom SVG Mango */}
        <svg
          viewBox="0 0 200 200"
          className="mango-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Mango skin gradient (sweet, blushing Alphonso) */}
            <linearGradient id="mangoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF59D" /> {/* soft yellow */}
              <stop offset="35%" stopColor="#FFCA28" /> {/* kesar gold */}
              <stop offset="70%" stopColor="#FF9800" /> {/* orange */}
              <stop offset="100%" stopColor="#FF5722" /> {/* blush red */}
            </linearGradient>

            {/* Mango leaf gradient */}
            <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a3e635" /> {/* lime green */}
              <stop offset="100%" stopColor="#15803d" /> {/* forest green */}
            </linearGradient>
          </defs>

          {/* Stem (brown branch attachment) */}
          <path
            d="M 100 55 C 102 42, 105 32, 112 25"
            stroke="#78350f"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Leaf - sways gently in the breeze */}
          <g className="mango-leaf">
            <path
              d="M 100 53 C 115 40, 142 38, 155 24 C 137 32, 112 48, 100 53 Z"
              fill="url(#leafGrad)"
            />
          </g>

          {/* Mango Body - wobbles gently */}
          <g className="mango-body">
            <path
              d="M 100 55 C 135 50, 168 80, 168 120 C 168 162, 125 188, 95 188 C 60 188, 42 158, 42 120 C 42 82, 65 60, 100 55 Z"
              fill="url(#mangoGrad)"
            />
          </g>
        </svg>
      </div>

      {/* Dynamic changing loading messages with key trigger to restart CSS animation */}
      <div key={msgIndex} className="loader-text">
        {messages[msgIndex]}
      </div>
    </div>
  );
}

export default PreLoader;

