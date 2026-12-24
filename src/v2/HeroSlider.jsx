import { useEffect, useRef, useState } from 'react';
import { slides } from '../data/homeV2';
import Icon from '../components/Icon';
import SectionLink from '../components/SectionLink';
import './HeroSlider.css';

const DURATION = 6800;

const ART_LABELS = {
  code: { badge: 'Enterprise Architecture', lines: ['Clean Core', 'Zero Guesswork', 'Production Ready'] },
  team: { badge: 'Dedicated Delivery', lines: ['Senior Engineers', 'Product Designers', 'Solution Architects'] },
};

const SAP_CERTS = [
  { label: 'SAP Fiori Application Developer', code: 'SAP Certified Development Associate', full: 'SAP Certified Development Associate – SAP Fiori Application Developer' },
  { label: 'ABAP with SAP NetWeaver 7.5', code: 'SAP Certified Development Associate', full: 'SAP Certified Development Associate – ABAP with SAP NetWeaver 7.50' },
  { label: 'ABAP with SAP NetWeaver 7.31', code: 'SAP Certified Development Associate', full: 'SAP Certified Development Associate – ABAP with SAP NetWeaver 7.31' },
  { label: 'Quote-to-Cash Management Private Cloud (BRIM)', code: 'Record of Achievement', full: 'Discovering the Capabilities of SAP Solutions for Quote-to-Cash Management Private Cloud (BRIM) for Business User – Record of Achievement' },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef([]);
  const total = slides.length;
  const active = slides[index];
  const artMeta = ART_LABELS[active.art] || ART_LABELS.code;

  const go = (i) => setIndex((i + total) % total);

  const handleTabKeyDown = (e, i) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (i + 1) % total;
    else if (e.key === 'ArrowLeft') next = (i - 1 + total) % total;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = total - 1;
    if (next === null) return;
    e.preventDefault();
    go(next);
    tabRefs.current[next]?.focus();
  };

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section
      className="hx-hero"
      id="top"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Atmospheric background layer */}
      <div className="hx-hero__bg" aria-hidden="true">
        <div className="hx-hero__grid-lines" />
        <div className="hx-hero__glow hx-hero__glow--orange" />
        <div className="hx-hero__glow hx-hero__glow--blue" />
      </div>

      <div className="container hx-hero__inner">
        {/* Top centered editorial masthead */}
        <header className="hx-hero__masthead" key={`copy-${index}`}>
          <span className="hx-hero__kicker">
            <span className="hx-hero__pulse" aria-hidden="true" />
            {active.kicker}
          </span>

          <h1>{active.title}</h1>
          <p className="hx-hero__lead">{active.body}</p>

          <div className="hx-hero__actions">
            <SectionLink href="#contact" className="btn btn--primary hx-hero__btn-primary">
              {active.primary} <Icon name="arrow" size={19} />
            </SectionLink>
            <SectionLink href="#work" className="btn btn--ghost">
              View Case Studies
            </SectionLink>
          </div>
        </header>

        {/* Horizontal capability tab switcher */}
        <div className="hx-hero__tabs" role="tablist" aria-label="Core focus areas">
          {slides.map((s, i) => {
            const isActive = i === index;
            return (
              <button
                key={s.kicker}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                className={`hx-hero__tab ${isActive ? 'is-active' : ''}`}
                onClick={() => go(i)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
              >
                <span className="hx-hero__tab-idx">{String(i + 1).padStart(2, '0')}</span>
                <span className="hx-hero__tab-label">{s.shortLabel || s.kicker}</span>
                {isActive && (
                  <i
                    className="hx-hero__tab-bar"
                    key={`bar-${index}`}
                    style={{
                      animationDuration: `${DURATION}ms`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Wide Bento Showcase Deck */}
        <div className="hx-hero__bento" key={`bento-${index}`}>
          {/* Left: High-contrast proof card */}
          <div className="hx-card hx-card--metric">
            <span className="hx-card__eyebrow">Verified Outcome</span>
            <strong className="hx-card__big">{active.metric || '3.4×'}</strong>
            <p className="hx-card__desc">{active.metricLabel || 'faster delivery to production'}</p>
            <div className="hx-card__foot">
              <Icon name="check" size={15} stroke={2.8} />
              <span>Tracked across live client launches</span>
            </div>
          </div>

          {/* Center: Visual showcase stage */}
          <div className="hx-card hx-card--stage">
            {active.photo ? (
              <div className="hx-stage__img-wrap">
                <img
                  src={active.photo}
                  alt={active.kicker}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
            ) : (
              <div className="hx-stage__schematic">
                <span className="hx-stage__chip">
                  <Icon name={active.art === 'team' ? 'users' : 'code'} size={15} stroke={2} />
                  {artMeta.badge}
                </span>
                <div className="hx-stage__pillars">
                  {artMeta.lines.map((line, idx) => (
                    <div className="hx-stage__pillar" key={line}>
                      <span>0{idx + 1}</span>
                      <strong>{line}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Delivery snapshot & carousel controls */}
          <div className="hx-card hx-card--meta">
            <div className="hx-meta__top">
              <span className="hx-meta__label">Delivery Snapshot</span>
              <span className="hx-meta__count">
                <b>{String(index + 1).padStart(2, '0')}</b> / {String(total).padStart(2, '0')}
              </span>
            </div>

            <div className="hx-meta__stats">
              <div>
                <strong>140+</strong>
                <span>Products shipped</span>
              </div>
              <div>
                <strong>98%</strong>
                <span>Client retention</span>
              </div>
              <div>
                <strong>48h</strong>
                <span>Sprint kickoff</span>
              </div>
            </div>

            <div className="hx-meta__controls">
              <button
                type="button"
                className="hx-ctrl-btn"
                onClick={() => go(index - 1)}
                aria-label="Previous highlight"
              >
                <Icon name="arrowLeft" size={18} />
              </button>
              <button
                type="button"
                className="hx-ctrl-btn"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              >
                <Icon name={paused ? 'play' : 'pause'} size={16} />
              </button>
              <button
                type="button"
                className="hx-ctrl-btn hx-ctrl-btn--next"
                onClick={() => go(index + 1)}
                aria-label="Next highlight"
              >
                <Icon name="arrow" size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* SAP-Certified Delivery Team credentials strip */}
        <div className="hx-certs" aria-label="SAP-Certified Delivery Team">
          <div className="hx-certs__head">
            <span className="hx-certs__icon" aria-hidden="true">
              <Icon name="award" size={20} stroke={1.9} />
            </span>
            <div>
              <strong>SAP-Certified Delivery Team</strong>
              <p>
                Our architects and developers hold official SAP certifications across ABAP
                Development (NetWeaver 7.31 &amp; 7.5), SAP Fiori Application Development,
                and Quote-to-Cash Management (BRIM).
              </p>
            </div>
          </div>

          <div className="hx-certs__list">
            {SAP_CERTS.map((cert) => (
              <div className="hx-cert-chip" key={cert.label} title={cert.full}>
                <Icon name="shield" size={16} stroke={2} />
                <div>
                  <span>{cert.label}</span>
                  <small>{cert.code}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
