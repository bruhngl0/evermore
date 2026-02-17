import "../styles/footer.scss";

// ── Social icon SVGs ───────────────────────────────────────
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919
      4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149
      3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204
      0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07
      -1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771
      4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259
      0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073
      1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98
      6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354
      -.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948
      0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281
      -.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759
      6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0
      10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791
      4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795
      0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
    />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148
      -.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15
      -1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018
      -.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099
      -.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487
      -.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297
      -1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096
      3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118
      .571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124
      -.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361
      -.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45
      4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0
      012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815
      11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588
      5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0
      11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"
    />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853
      0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9
      1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337
      7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063
      1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782
      13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0
      1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24
      22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
    />
  </svg>
);

// ── Emblem SVG (EM monogram in bordered square) ────────────
const EvermoreMark = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 34 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="1"
      y="1"
      width="32"
      height="32"
      stroke="rgba(168,184,200,0.45)"
      strokeWidth="1.2"
    />
    {/* E */}
    <text
      x="5"
      y="24"
      fontFamily="'Cinzel', serif"
      fontSize="18"
      fontWeight="500"
      fill="white"
      letterSpacing="-1"
    >
      EM
    </text>
  </svg>
);

// ── Footer component ───────────────────────────────────────
export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { label: "Instagram", icon: <InstagramIcon />, href: "#" },
    { label: "WhatsApp", icon: <WhatsAppIcon />, href: "#" },
    { label: "LinkedIn", icon: <LinkedInIcon />, href: "#" },
  ];

  return (
    <footer className="footer">
      <div className="footer__top-rule" />

      {/* Logo */}
      <div className="footer__logo-wrap">
        <div className="footer__logo-badge">
          <span className="footer__logo-estd">ESTD</span>
          <div className="footer__logo-emblem">
            <EvermoreMark />
          </div>
          <span className="footer__logo-estd">2025</span>
        </div>
        <span className="footer__logo-name">Evermore</span>
        <span className="footer__logo-sub">Men's Jewellery</span>
      </div>

      {/* Contact */}
      <div className="footer__contact">
        <a href="tel:+919191919191" className="footer__contact-item">
          +91 9191919191
        </a>
        <span className="footer__contact-pipe">|</span>
        <a href="mailto:evermore@info.com" className="footer__contact-item">
          <strong>evermore@info.com</strong>
        </a>
      </div>

      {/* Socials */}
      <div className="footer__socials">
        {socials.map(({ label, icon, href }) => (
          <a
            key={label}
            href={href}
            className="footer__social-btn"
            aria-label={label}
          >
            {icon}
          </a>
        ))}
      </div>

      <div className="footer__bottom-rule" />

      {/* Copyright */}
      <p className="footer__copy">
        <span className="footer__copy-icon">©</span>
        {year}, Evermore, All rights reserved.
      </p>
    </footer>
  );
}
