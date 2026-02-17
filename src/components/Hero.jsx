import { useState, useEffect } from "react";

const MenuIcon = () => (
  <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
    <line
      x1="0"
      y1="1"
      x2="22"
      y2="1"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <line
      x1="0"
      y1="8"
      x2="22"
      y2="8"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <line
      x1="0"
      y1="15"
      x2="22"
      y2="15"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

const UserIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);

const BagIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
);

const StarMedallion = () => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: "100%", height: "100%" }}
  >
    {/* Outer gold ring */}
    <circle cx="50" cy="50" r="48" fill="#C9A84C" />
    {/* Inner black circle */}
    <circle cx="50" cy="50" r="40" fill="#1a1008" />
    {/* 4-pointed star shape */}
    <path
      d="M50 14 C50 14 54 36 68 36 C68 36 54 40 50 62 C50 62 46 40 32 36 C32 36 46 36 50 14Z"
      fill="#C9A84C"
      transform="rotate(0, 50, 38)"
    />
    <path
      d="M50 14 C50 14 54 36 68 36 C68 36 54 40 50 62 C50 62 46 40 32 36 C32 36 46 36 50 14Z"
      fill="#C9A84C"
      transform="rotate(90, 50, 38)"
    />
    {/* Subtle inner ring glint */}
    <circle
      cx="50"
      cy="50"
      r="40"
      fill="none"
      stroke="#C9A84C"
      strokeWidth="0.5"
      opacity="0.4"
    />
  </svg>
);

const NecklaceIllustration = () => (
  <svg
    viewBox="0 0 320 480"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{
      width: "100%",
      height: "100%",
      filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.6))",
    }}
  >
    <defs>
      <linearGradient id="chainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E8C96A" />
        <stop offset="40%" stopColor="#C9A84C" />
        <stop offset="70%" stopColor="#F0D780" />
        <stop offset="100%" stopColor="#A8883A" />
      </linearGradient>
      <linearGradient id="pendantGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F0D780" />
        <stop offset="50%" stopColor="#C9A84C" />
        <stop offset="100%" stopColor="#8A6E28" />
      </linearGradient>
      <radialGradient id="diskGrad" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#2a1a08" />
        <stop offset="100%" stopColor="#0d0805" />
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Chain left side */}
    {Array.from({ length: 22 }).map((_, i) => {
      const t = i / 21;
      const x = 60 + t * 80;
      const y = 30 + t * t * 180;
      const angle = Math.atan2(t * 360, 80) * (180 / Math.PI);
      return (
        <ellipse
          key={`cl-${i}`}
          cx={x}
          cy={y}
          rx="5"
          ry="3"
          fill="none"
          stroke="url(#chainGrad)"
          strokeWidth="2"
          transform={`rotate(${angle + 45}, ${x}, ${y})`}
          filter="url(#glow)"
        />
      );
    })}

    {/* Chain right side */}
    {Array.from({ length: 22 }).map((_, i) => {
      const t = i / 21;
      const x = 260 - t * 80;
      const y = 30 + t * t * 180;
      const angle = Math.atan2(t * 360, 80) * (180 / Math.PI);
      return (
        <ellipse
          key={`cr-${i}`}
          cx={x}
          cy={y}
          rx="5"
          ry="3"
          fill="none"
          stroke="url(#chainGrad)"
          strokeWidth="2"
          transform={`rotate(${-(angle + 45)}, ${x}, ${y})`}
          filter="url(#glow)"
        />
      );
    })}

    {/* Bail / connector */}
    <rect
      x="152"
      y="202"
      width="16"
      height="22"
      rx="4"
      fill="url(#pendantGrad)"
    />
    <rect
      x="154"
      y="198"
      width="12"
      height="8"
      rx="3"
      fill="none"
      stroke="url(#pendantGrad)"
      strokeWidth="2"
    />

    {/* Pendant outer ring */}
    <circle cx="160" cy="260" r="46" fill="url(#pendantGrad)" />
    {/* Pendant inner black disk */}
    <circle cx="160" cy="260" r="38" fill="url(#diskGrad)" />

    {/* 4-pointed star */}
    <path
      d="M160 228 C160 228 166 248 178 252 C178 252 166 256 160 276 C160 276 154 256 142 252 C142 252 154 248 160 228Z"
      fill="url(#pendantGrad)"
      filter="url(#glow)"
    />
    <path
      d="M160 228 C160 228 166 248 178 252 C178 252 166 256 160 276 C160 276 154 256 142 252 C142 252 154 248 160 228Z"
      fill="url(#pendantGrad)"
      transform="rotate(90, 160, 252)"
      filter="url(#glow)"
    />

    {/* Rim highlight */}
    <circle
      cx="160"
      cy="260"
      r="38"
      fill="none"
      stroke="#E8C96A"
      strokeWidth="0.5"
      opacity="0.5"
    />
    <circle
      cx="160"
      cy="260"
      r="46"
      fill="none"
      stroke="#F0D780"
      strokeWidth="0.8"
      opacity="0.3"
    />
  </svg>
);

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Cormorant Garamond', 'Didot', 'Georgia', serif",
        background: "#f9f5ef",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Cinzel:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hero-nav {
          opacity: 0;
          transform: translateY(-10px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .hero-nav.loaded { opacity: 1; transform: translateY(0); }

        .hero-content {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 1s ease 0.3s, transform 1s ease 0.3s;
        }
        .hero-content.loaded { opacity: 1; transform: translateY(0); }

        .hero-image-wrap {
          opacity: 0;
          transform: scale(0.96) translateY(10px);
          transition: opacity 1.2s ease 0.5s, transform 1.2s ease 0.5s;
        }
        .hero-image-wrap.loaded { opacity: 1; transform: scale(1) translateY(0); }

        .nav-icon-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #1a1008;
          padding: 4px;
          display: flex;
          align-items: center;
          opacity: 0.8;
          transition: opacity 0.2s;
        }
        .nav-icon-btn:hover { opacity: 1; }

        .cta-btn {
          background: #1a1008;
          color: #f0d780;
          border: none;
          padding: 14px 40px;
          font-family: 'Cinzel', serif;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.3s, color 0.3s, transform 0.2s;
        }
        .cta-btn:hover {
          background: #C9A84C;
          color: #1a1008;
          transform: translateY(-1px);
        }

        .pendant-float {
          animation: pendantFloat 6s ease-in-out infinite;
        }
        @keyframes pendantFloat {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }

        .shimmer-line {
          background: linear-gradient(90deg, transparent, #C9A84C44, transparent);
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .logo-box {
          border: 1.5px solid #1a1008;
          padding: 8px 20px;
          letter-spacing: 4px;
          font-family: 'Cinzel', serif;
          font-size: 16px;
          font-weight: 500;
          color: #1a1008;
          text-transform: uppercase;
          transition: background 0.3s, color 0.3s;
          cursor: pointer;
          user-select: none;
        }
        .logo-box:hover {
          background: #1a1008;
          color: #f0d780;
        }

        .tag-label {
          font-family: 'Cinzel', serif;
          font-size: 9px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #C9A84C;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 1s ease 0.8s, transform 1s ease 0.8s;
        }
        .tag-label.loaded { opacity: 1; transform: translateY(0); }

        .hero-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 300;
          font-size: clamp(42px, 8vw, 72px);
          line-height: 1.05;
          color: #1a1008;
          letter-spacing: -1px;
        }

        .hero-sub {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: clamp(15px, 2.5vw, 19px);
          color: #7a6040;
          line-height: 1.6;
          font-weight: 300;
        }

        .texture-bg {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          opacity: 0.5;
        }

        .gold-divider {
          height: 1px;
          width: 60px;
          background: linear-gradient(90deg, transparent, #C9A84C, transparent);
        }
      `}</style>

      {/* Nav */}
      <nav
        className={`hero-nav ${loaded ? "loaded" : ""}`}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 28px",
          borderBottom: "1px solid #e8dece",
          background: "#f9f5ef",
          position: "relative",
          zIndex: 10,
        }}
      >
        <button className="nav-icon-btn">
          <MenuIcon />
        </button>

        <div className="">
          <img src="Logo.svg" />
        </div>

        <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
          <button className="nav-icon-btn">
            <BagIcon />
          </button>
        </div>
      </nav>

      {/* Hero body */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "relative",
          paddingBottom: "48px",
        }}
      >
        <div className="texture-bg" />

        {/* Top label */}
        <div
          className={`tag-label ${loaded ? "loaded" : ""}`}
          style={{ marginTop: "36px" }}
        >
          New Collection · 2026
        </div>

        {/* Headline */}
        <div
          className={`hero-content ${loaded ? "loaded" : ""}`}
          style={{
            textAlign: "center",
            padding: "20px 32px 0",
            maxWidth: "440px",
          }}
        >
          <h1 className="hero-title">
            Celestial
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>Medallion</em>
          </h1>
        </div>

        {/* Pendant illustration */}
        <div
          className={`hero-image-wrap ${loaded ? "loaded" : ""}`}
          style={{
            width: "min(320px, 88vw)",
            margin: "20px auto",
            position: "relative",
          }}
        >
          {/* Warm glow behind pendant */}
          <div
            style={{
              position: "absolute",
              bottom: "20%",
              left: "50%",
              transform: "translateX(-50%)",
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, #C9A84C22 0%, transparent 70%)",
              filter: "blur(20px)",
              pointerEvents: "none",
            }}
          />

          <div
            className="pendant-float"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              cursor: "pointer",
              transition: "filter 0.4s",
              filter: hovered
                ? "drop-shadow(0 20px 40px rgba(201,168,76,0.35))"
                : "drop-shadow(0 12px 28px rgba(0,0,0,0.2))",
            }}
          >
            <NecklaceIllustration />
          </div>
        </div>

        {/* Sub copy */}
        <div
          className={`hero-content ${loaded ? "loaded" : ""}`}
          style={{
            textAlign: "center",
            padding: "0 32px",
            maxWidth: "340px",
          }}
        >
          <div className="gold-divider" style={{ margin: "0 auto 20px" }} />
          <p className="hero-sub">
            A four-pointed star set in midnight enamel —<br />
            hand-finished in 18k gold vermeil.
          </p>
        </div>

        {/* CTA */}
        <div
          className={`hero-content ${loaded ? "loaded" : ""}`}
          style={{ marginTop: "32px" }}
        >
          <button className="cta-btn">Shop Now</button>
        </div>

        {/* Bottom shimmer line */}
        <div
          className="shimmer-line"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "1px",
          }}
        />
      </div>
    </div>
  );
}
