import { useEffect, useRef, useState } from 'react';
import { slides } from '../data/homeV2';
import Icon from '../components/Icon';
import SectionLink from '../components/SectionLink';
import './HeroSlider.css';

const DURATION = 7000;

const SAP_CERTS = [
  {
    label: 'SAP Fiori Application Developer',
    tier: 'Development Associate',
    full: 'SAP Certified Development Associate - SAP Fiori Application Developer',
  },
  {
    label: 'ABAP with SAP NetWeaver 7.5',
    tier: 'Development Associate',
    full: 'SAP Certified Development Associate - ABAP with SAP NetWeaver 7.50',
  },
  {
    label: 'ABAP with SAP NetWeaver 7.31',
    tier: 'Development Associate',
    full: 'SAP Certified Development Associate - ABAP with SAP NetWeaver 7.31',
  },
  {
    label: 'Quote-to-Cash Management (BRIM)',
    tier: 'Record of Achievement',
    full: 'Discovering the Capabilities of SAP Solutions for Quote-to-Cash Management Private Cloud (BRIM)',
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef([]);
  const total = slides.length;
  const active = slides[index];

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
      <div className="container hx-hero__inner">
        <div className="hx-hero__masthead" key={`copy-${index}`}>
          <h1>{active.title}</h1>
          <p className="hx-hero__lead">{active.body}</p>
          <div className="hx-hero__actions">
            <SectionLink href="#contact" className="btn btn--primary">
              {active.primary} <Icon name="arrow" size={16} />
            </SectionLink>
          </div>
        </div>

        <div className="hx-hero__bar">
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
                  {s.shortLabel || s.kicker}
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

          <p className="hx-hero__outcome">
            <strong>{active.metric || '3.4×'}</strong> {active.metricLabel || 'faster delivery to production'}
          </p>
        </div>

        <div className="hx-certs" aria-label="SAP-certified delivery team">
          <div className="hx-certs__head">
            <Icon name="award" size={18} stroke={1.9} />
            <span className="hx-certs__title">SAP-certified delivery team</span>
          </div>
          <ul className="hx-certs__list">
            {SAP_CERTS.map((cert) => (
              <li className="hx-cert-item" key={cert.label} title={cert.full}>
                <Icon name="shield" size={16} stroke={1.9} />
                <div>
                  <strong>{cert.label}</strong>
                  <span>{cert.tier}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
