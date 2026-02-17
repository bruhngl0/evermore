import { useEffect, useRef } from "react";
import "../styles/about.scss";

// ── Intersection Observer hook ─────────────────────────────
function useReveal(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
}

// ── Card component ─────────────────────────────────────────
const AboutCard = ({
  label,
  title,
  body,
  imageSrc,
  imageAlt,
  delay = "0.25s",
}) => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <article
      className="about-card"
      ref={ref}
      style={{ transitionDelay: delay }}
    >
      <div className="about-card__image-wrap">
        <div className="about-card__image-inner">
          <img src={imageSrc} alt={imageAlt} className="about-card__img" />
        </div>
        <div className="about-card__image-overlay" />
      </div>
      <div className="about-card__body">
        <span className="about-card__label">{label}</span>
        <h3 className="about-card__title">{title}</h3>
        <div className="about-card__divider" />
        <p className="about-card__text">{body}</p>
      </div>
    </article>
  );
};

// ── Main component ─────────────────────────────────────────
export default function AboutSection() {
  const headerRef = useRef(null);
  useReveal(headerRef);

  return (
    <section className="about-section" aria-labelledby="about-title">
      {/* Header */}
      <header className="about-section__header" ref={headerRef}>
        <span className="about-section__eyebrow">Est. 2024 · London</span>
        <h2 className="about-section__title" id="about-title">
          Who We Are?
        </h2>
        <div className="about-section__divider" />
        <p className="about-section__intro">
          Evermore is a contemporary luxury men's jewellery brand crafted for
          those who value depth, identity, and permanence. Every piece is
          designed with the intention of becoming a lifelong companion —{" "}
          <em>a symbol you carry, not just wear.</em>
          <br />
          <br />
          Our name represents enduring strength and timeless character, rooted
          in a philosophy where jewellery is more than ornamentation; it is{" "}
          <em>personal architecture — a story forged in metal.</em>
        </p>
      </header>

      {/* Cards */}
      <div className="about-section__cards">
        <AboutCard
          label="Our Vision"
          title="Brand Vision"
          imageSrc="one.png"
          imageAlt="Brand Vision — Evermore bracelet"
          delay="0.1s"
          body="Our vision at Evermore is to redefine modern men's jewellery by creating pieces that become lasting symbols of identity. We imagine a world where men express themselves through timeless materials — where jewellery is not an accessory, but an extension of character. Evermore aims to become an iconic luxury house, known for sculptural forms, meaningful symbolism, and an uncompromising commitment to craftsmanship."
        />

        <AboutCard
          label="Our Mission"
          title="Brand Mission"
          imageSrc="two.png"
          imageAlt="Brand Mission — Evermore necklace"
          delay="0.3s"
          body="Our mission is to design and craft men's jewellery that balances durability, minimalism, and quiet luxury. Each Evermore piece is created with premium metals, precise manufacturing, and a deep focus on form and proportion. We are committed to using high-quality alloys, expert finishing techniques, and long-lasting materials to ensure every piece feels substantial, intentional, and built to last."
        />
      </div>
    </section>
  );
}
