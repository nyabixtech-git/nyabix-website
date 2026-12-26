import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';
import { techCategories, getTechByCategory } from '../helpers/techStack';
import { servicesV2, industries, solutions, clientsV2, aiBanner, trustHighlights } from '../data/homeV2';
import { caseStudies, company } from '../data/content';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import SectionLink from '../components/SectionLink';
import PhoneSwap from '../components/PhoneSwap';
import { SectionHeader } from '../components/ui';
import '../components/Contact.css';
import './ProposalPanel.css';
import './Sections.css';

const tabs = techCategories;

/* ---------------- Why Choose Us / Trust Bar ---------------- */
export function TrustBar() {
  return (
    <section className="v2-trust" id="why-choose-us" aria-label="Why choose Nyabix">
      <div className="container">
        <div className="v2-trust__grid">
          {trustHighlights.map((item, i) => (
            <Reveal className="v2-trust__item" key={item.title} delay={i * 60}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- About strip ---------------- */
export function AboutStrip() {
  return (
    <section className="v2-about" id="about">
      <div className="container v2-about__grid">
        <Reveal variant="left">
          <SectionHeader
            title="Your consultancy for measurable AI momentum"
            className="mb-0"
          />
        </Reveal>
        <Reveal variant="right">
          <p className="v2-about__text">
            NYABIX partners with enterprise leaders to move past hype. We design, engineer, and scale AI systems,
            SAP integrations, and digital products with clear accountability and outcomes you can track.
          </p>
          <div className="v2-about__nums">
            <div><strong>140+</strong><span>Launches shipped</span></div>
            <div><strong>98%</strong><span>Client retention</span></div>
            <div><strong>3.4×</strong><span>Faster delivery</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Services grid ---------------- */
export function ServicesGrid() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal>
          <SectionHeader
            title="Capabilities built for enterprise growth"
            description="From executive AI roadmaps to high-volume production, our teams deliver clarity, speed, and lasting ROI."
            align="split"
          />
        </Reveal>
        <div className="v2-services">
          {servicesV2.map((s, i) => (
            <Reveal className="v2-svc" key={s.title} delay={(i % 3) * 60}>
              <span className="v2-svc__icon"><Icon name={s.icon} size={22} stroke={1.7} /></span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <SectionLink href="#contact" className="v2-more">Discuss capability <Icon name="arrow" size={15} /></SectionLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- AI band ---------------- */
export function AiBand() {
  return (
    <section className="v2-ai" id="ai">
      <div className="container">
        <Reveal className="v2-ai__box">
          <div className="v2-ai__copy">
            <h2>{aiBanner.title}</h2>
            <p>{aiBanner.body}</p>
            <SectionLink href="#contact" className="btn btn--primary">{aiBanner.cta} <Icon name="arrow" size={16} /></SectionLink>
          </div>
          <ul className="v2-ai__list">
            {['AI chat assistants', 'Document and image AI', 'Predictive analytics', 'Workflow automation'].map((t) => (
              <li key={t}><Icon name="check" size={16} stroke={2.5} />{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Industries We Serve ---------------- */
export function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section className="section section--soft" id="industries">
      <div className="container">
        <Reveal>
          <SectionHeader
            title="Solutions tailored to your industry"
            description="Select a sector to review typical workflows and deliverables we build."
            align="split"
          />
        </Reveal>

        <div className="ind-layout">
          <div className="ind-list-wrap">
            <div className="ind-list" role="tablist" aria-label="Industries we serve">
              {industries.map((ind, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={ind.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ind-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                  >
                    {ind.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ind-detail" key={`detail-${current.title}`}>
            <h3>{current.title}</h3>
            <p className="ind-content__desc">{current.body}</p>
            <ul className="ind-preview__list">
              {(current.features || []).map((feat) => (
                <li key={feat}>
                  <Icon name="check" size={15} stroke={2.4} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <SectionLink href="#contact" className="v2-more">
              Explore {current.title} work <Icon name="arrow" size={15} />
            </SectionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Case studies ---------------- */
export function Work() {
  const [featured, ...rest] = caseStudies;
  return (
    <section className="section" id="work">
      <div className="container">
        <Reveal>
          <SectionHeader
            title="Selected work and measurable outcomes"
            description="Anonymized engagements where we delivered reliable, maintainable enterprise systems."
            align="split"
          />
        </Reveal>

        <Reveal>
          <Link to={`/case-studies/${featured.slug}`} className="v2-feat">
            <div className="v2-feat__copy">
              <p className="v2-meta">{featured.tag} / {featured.platforms.join(', ')}</p>
              <h3>{featured.title}</h3>
              <p className="v2-feat__summary">{featured.summary}</p>
              <span className="v2-more v2-more--light">Read case study <Icon name="arrow" size={15} /></span>
            </div>
            <div className="v2-feat__metric">
              <strong>{featured.metric}</strong>
              <span>{featured.metricLabel}</span>
            </div>
          </Link>
        </Reveal>

        <div className="v2-work">
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 60}>
              <Link to={`/case-studies/${c.slug}`} className="v2-case">
                <p className="v2-meta">{c.tag}, {c.platforms[0]}</p>
                <h3>{c.title}</h3>
                <p className="v2-case__body">{c.body}</p>
                <div className="v2-case__foot">
                  <div className="v2-case__metric">
                    <strong>{c.metric}</strong>
                    <span>{c.metricLabel}</span>
                  </div>
                  <Icon name="arrow" size={18} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Clients marquee (optional export) ---------------- */
export function Clients() {
  const rowA = clientsV2.slice(0, 6);
  const rowB = clientsV2.slice(6);
  const Logo = ({ name }) => <span className="v2-client">{name}</span>;
  return (
    <section className="v2-clients">
      <div className="container">
        <p className="v2-clients__title">Trusted by growing enterprises</p>
      </div>
      <div className="marquee" style={{ '--speed': '32s' }}>
        <div className="marquee__track">{[...rowA, ...rowA, ...rowA, ...rowA].map((n, i) => <Logo key={i} name={n} />)}</div>
      </div>
      <div className="marquee marquee--reverse" style={{ '--speed': '36s' }}>
        <div className="marquee__track">{[...rowB, ...rowB, ...rowB, ...rowB].map((n, i) => <Logo key={i} name={n} />)}</div>
      </div>
    </section>
  );
}

/* ---------------- Solutions + tech stack ---------------- */
export function SolutionsTech() {
  const [tab, setTab] = useState(tabs[0]);
  const activeItems = getTechByCategory(tab);

  const handleTabKeyDown = (e, i) => {
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    setTab(tabs[next]);
    const list = e.currentTarget.parentElement;
    list?.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  return (
    <section className="section section--dark v2-sol" id="solutions">
      <div className="v2-sol__glow" aria-hidden="true" />
      <div className="container">
        <div className="v2-sol__grid">
          <Reveal variant="left" className="v2-sol__intro">
            <h2>{solutions.title}</h2>
            <p>{solutions.body}</p>
            <SectionLink href="#contact" className="btn btn--primary">Book a Strategy Call <Icon name="arrow" size={16} /></SectionLink>
          </Reveal>
          <div className="v2-sol__tiles">
            {solutions.items.map((s) => (
              <div className="v2-sol__tile" key={s.label}>
                <Icon name={s.icon} size={20} stroke={1.7} />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="v2-tech">
          <div className="v2-tech__head">
            <h3>Our Tech Stack</h3>
            <div className="v2-tech__tabs" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={t === tab}
                  className={t === tab ? 'is-on' : ''}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="v2-tech__grid" key={tab}>
            {getTechByCategory(tab).map((tech, i) => (
              <div
                className="v2-tech__item"
                key={tech.name}
                style={{ '--i': i }}
              >
                <img
                  src={tech.logo}
                  alt={`${tech.name} logo`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {tech.name}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Client partnerships ---------------- */
export function Reviews() {
  const base = import.meta.env.BASE_URL;
  const clients = [
    { name: 'PARCO', logo: `${base}parco-logo.png` },
    { name: 'Pakistan State Oil', logo: `${base}pso-logo.png` },
    { name: 'Indus Motors (IMC)', logo: `${base}indus-motors-logo.jfif` },
    { name: 'Moonshot Technologies', logo: `${base}moonshot-logo.webp` },
  ];

  return (
    <section className="section v2-partners" id="clients">
      <div className="container">
        <Reveal>
          <SectionHeader
            title="Trusted by industry leaders"
            description="Long-term partnerships built on dependable engineering and clear delivery."
            align="split"
          />
        </Reveal>

        <ul className="v2-partners__grid">
          {clients.map((client) => (
            <li className="v2-partners__logo" key={client.name}>
              <img src={client.logo} alt={client.name} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Contact band ---------------- */
export function ContactBand() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const companyName = formData.get('company');

    const templateParams = {
      from_name: String(formData.get('from_name') || '').trim(),
      from_email: String(formData.get('from_email') || '').trim(),
      phone: String(formData.get('phone') || '').trim() || 'Not provided',
      services: companyName ? `Company: ${String(companyName).trim()}` : 'General Contact Form',
      message: String(formData.get('message') || '').trim() || 'No project details provided',
      to_email: company.email,
    };

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !publicKey) {
      setError('Our inquiry service is temporarily unavailable. Please email us directly.');
      setLoading(false);
      return;
    }

    try {
      await emailjs.send(serviceID, templateID, templateParams, publicKey);
      setSent(true);
      form.reset();
    } catch {
      setError('Unable to send your request. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="v2-contact" id="contact">
      <div className="container v2-contact__grid">
        <Reveal variant="left" className="v2-contact__info">
          <h2>Discuss your project</h2>
          <p>Share a brief outline and we will reply with a scoped consultation, timeline, and next steps.</p>
          <ul>
            <li>
              <Icon name="pin" size={18} />
              <div><small>Headquarters</small>{company.address}</div>
            </li>
            <li>
              <Icon name="phone" size={18} />
              <div><small>Phone</small><a href={company.phoneHref}><PhoneSwap /></a></div>
            </li>
            <li>
              <Icon name="mail" size={18} />
              <div><small>Email</small><a href={`mailto:${company.email}`}>{company.email}</a></div>
            </li>
          </ul>
        </Reveal>
        <Reveal variant="right" className="v2-contact__card">
          {sent ? (
            <div className="v2-contact__done">
              <span><Icon name="check" size={28} stroke={2.5} /></span>
              <h3>Inquiry sent</h3>
              <p>We will reply within one business day.</p>
              <button type="button" className="btn btn--outline" onClick={() => setSent(false)}>Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3>Request a consultation</h3>
              <div className="field-row">
                <label className="field"><input name="from_name" required placeholder=" " /><span>Full name</span></label>
                <label className="field"><input name="from_email" required type="email" placeholder=" " /><span>Email</span></label>
              </div>
              <div className="field-row">
                <label className="field"><input name="phone" type="tel" placeholder=" " /><span>Phone</span></label>
                <label className="field"><input name="company" placeholder=" " /><span>Company</span></label>
              </div>
              <label className="field"><textarea name="message" rows={4} required placeholder=" " /><span>Project details</span></label>
              <label className="pp__consent"><input type="checkbox" required /> I agree to be contacted about this request.</label>
              {error && <p role="alert" className="pp__error">{error}</p>}
              <button className="btn btn--primary" type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Send inquiry'} {!loading && <Icon name="arrow" size={16} />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
