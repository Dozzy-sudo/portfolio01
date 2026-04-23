import React from "react";

// Animated ocean waves + subtle particles + sun glow
// Pure SVG/CSS, no external libs.
const WaveBackground = ({ pirateMode = false }) => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Sun / moon glow */}
      <div
        className={`absolute rounded-full blur-3xl opacity-60 transition-opacity duration-700 ${
          pirateMode ? "bg-[#ff6b35]" : "bg-[#e8b73b]"
        }`}
        style={{
          width: 560,
          height: 560,
          right: "-120px",
          top: "-140px",
        }}
      />
      <div
        className="absolute rounded-full blur-[120px] opacity-30 bg-[#1e3a5f]"
        style={{ width: 700, height: 700, left: "-200px", bottom: "-250px" }}
      />

      {/* Stars / particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="op-particle"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 10) * 0.4}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      {/* Animated waves at bottom */}
      <svg
        className="absolute bottom-0 left-0 w-[200%] h-[34vh] op-wave-move"
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="wave1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0a1628" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          fill="url(#wave1)"
          d="M0,160 C240,220 480,100 720,160 C960,220 1200,100 1440,160 C1680,220 1920,100 2160,160 C2400,220 2640,100 2880,160 L2880,320 L0,320 Z"
        />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-[200%] h-[28vh] op-wave-move-slow opacity-80"
        viewBox="0 0 2880 320"
        preserveAspectRatio="none"
      >
        <path
          fill="#0a1628"
          d="M0,200 C240,140 480,260 720,200 C960,140 1200,260 1440,200 C1680,140 1920,260 2160,200 C2400,140 2640,260 2880,200 L2880,320 L0,320 Z"
        />
      </svg>

      {/* Drifting ship silhouette */}
      <div className="absolute bottom-[26vh] left-0 w-full">
        <div className="op-ship-drift">
          <svg width="140" height="110" viewBox="0 0 140 110" fill="none">
            <g>
              {/* mast */}
              <line x1="70" y1="10" x2="70" y2="78" stroke="#e8b73b" strokeWidth="2" />
              {/* sail */}
              <path
                d="M70 14 L110 46 L70 46 Z"
                fill="#e8d5a7"
                opacity="0.95"
              />
              <path d="M70 50 L102 76 L70 76 Z" fill="#e8d5a7" opacity="0.9" />
              {/* skull on sail */}
              <circle cx="88" cy="32" r="4" fill="#0a1628" />
              {/* hull */}
              <path
                d="M28 82 L112 82 L100 104 L40 104 Z"
                fill="#6b3410"
                stroke="#e8b73b"
                strokeWidth="1.5"
              />
              {/* flag */}
              <path d="M70 10 L92 14 L70 18 Z" fill="#8b1a1a" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default WaveBackground;
