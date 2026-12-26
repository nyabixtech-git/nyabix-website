import { useState } from 'react';
import Icon from '../components/Icon';
import SectionLink from '../components/SectionLink';
import './HeroSlider.css';

const SAP_CERTS = [
  {
    label: 'SAP Fiori Application Developer',
    tier: 'Development Associate',
    full: 'SAP Certified Development Associate - SAP Fiori Application Developer',
  },
  {
    label: 'ABAP with SAP NetWeaver 7.50',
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

const LAYERS = [
  {
    name: 'Experience',
    tools: ['Web', 'Mobile', 'Portals', 'Dashboards'],
  },
  {
    name: 'Applications',
    tools: ['Business Logic', 'Workflows', 'Services'],
  },
  {
    name: 'Intelligence & Integration',
    tools: ['AI', 'APIs', 'Automation', 'Data'],
  },
];

const CORE_STATES = [
  {
    label: 'Technology foundation',
    tag: 'Existing systems',
    note: 'A connected architecture built around your existing technology.',
  },
  {
    label: 'Technology foundation',
    tag: 'Modernized systems',
    note: 'The foundation evolves. Application layers remain independent.',
  },
  {
    label: 'Technology foundation',
    tag: 'Cloud + AI ecosystem',
    note: 'New technologies integrate without rebuilding everything above.',
  },
];

function RefreshIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  );
}

function SoftwareStack() {
  const [step, setStep] = useState(0);
  const current = CORE_STATES[step];
  const upgraded = step > 0;
  const isLast = step === CORE_STATES.length - 1;

  const handleAction = () => {
    setStep((prev) => (prev + 1) % CORE_STATES.length);
  };

  return (
    <div className="stack" aria-label="Interactive technology-independent software architecture">
      <ul>
        {LAYERS.map((layer) => (
          <li key={layer.name} className={upgraded ? 'is-stable' : undefined}>
            <strong>
              {upgraded && <span className="stack__dot" aria-hidden="true" />}
              {layer.name}
            </strong>

            <span className="stack__tags">
              {layer.tools.map((tool) => (
                <code key={tool}>{tool}</code>
              ))}
            </span>
          </li>
        ))}

        <li className="stack__core" key={current.tag}>
          <strong>{current.label}</strong>
          <span className="stack__tags">
            <code>{current.tag}</code>
          </span>
        </li>
      </ul>

      <div className="stack__foot">
        <p aria-live="polite">{current.note}</p>
        <button
          type="button"
          className={isLast ? 'stack__action stack__action--reset' : 'stack__action'}
          onClick={handleAction}
        >
          {isLast && <RefreshIcon />}
          {isLast ? 'Reset' : upgraded ? 'Evolve again' : 'Evolve systems'}
        </button>
      </div>
    </div>
  );
}

export default function HeroSlider() {
  return (
    <section className="hx-hero" id="top">
      <div className="container">
        <div className="hx-hero__top">
          <div className="hx-hero__copy">
            <h1>Software that still works after the next upgrade.</h1>
            <p>
              We have 9+ years of SAP delivery behind us. We also build web and
              mobile products.
            </p>
            <SectionLink href="#contact" className="btn btn--outline">
              Talk to the team
            </SectionLink>
          </div>

          <SoftwareStack />
        </div>

        <div className="hx-hero__certs">
          <div className="hx-hero__certs-head">
            <Icon name="award" size={16} stroke={2} />
            <span>SAP credentials</span>
          </div>
          <ul className="hx-hero__certs-list">
            {SAP_CERTS.map((cert) => (
              <li key={cert.label} title={cert.full}>
                <Icon name="shield" size={15} stroke={2} />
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
