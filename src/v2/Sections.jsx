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
    <section className="v2-trust" id="why-choose-us" aria-label="Why Choose Us">
      <div className="container">
        <Reveal className="v2-trust__head">
          <span className="eyebrow">Why Choose Us</span>
        </Reveal>
        <div className="v2-trust__grid">
          {trustHighlights.map((item, i) => (
            <Reveal className="v2-trust__item" key={item.title} delay={i * 70}>
              <span className="v2-trust__icon">
                <Icon name={item.icon} size={20} stroke={1.9} />
              </span>
              <div className="v2-trust__copy">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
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
            eyebrow="Who we are"
            title={<>Your consultancy for <span className="grad-text">measurable AI momentum</span></>}
            className="mb-0"
          />
        </Reveal>
        <Reveal variant="right">
          <p className="v2-about__text">
          NYABIX partners with ambitious leaders to move past hype. We design, engineer, and scale AI systems,
          enterprise web platforms, and mobile products with clear accountability and outcomes you can track.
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
            eyebrow="Capabilities"
            title={<>Everything required to <span className="grad-text">accelerate growth</span></>}
            description="From executive AI roadmap to high-volume production, our teams deliver clarity, speed, and lasting ROI."
            align="split"
          />
        </Reveal>
        <div className="v2-services">
          {servicesV2.map((s, i) => (
            <Reveal className="v2-svc" key={s.title} delay={(i % 3) * 80}>
              <span className="v2-svc__num">0{i + 1}</span>
              <span className="v2-svc__icon"><Icon name={s.icon} size={26} stroke={1.7} /></span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <SectionLink href="#contact" className="v2-more">Learn more <Icon name="arrow" size={16} /></SectionLink>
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
        <Reveal className="v2-ai__box" variant="zoom">
          <div className="v2-ai__grid" aria-hidden="true" />
          <div className="v2-ai__orb" aria-hidden="true" />
          <div className="v2-ai__copy">
            <span className="v2-ai__kicker"><span className="hero__pulse" /> {aiBanner.kicker}</span>
            <h2>{aiBanner.title}</h2>
            <p>{aiBanner.body}</p>
            <SectionLink href="#contact" className="btn btn--primary">{aiBanner.cta} <Icon name="arrow" size={18} /></SectionLink>
          </div>
          <ul className="v2-ai__list">
            {['AI chat assistants', 'Document & image AI', 'Predictive analytics', 'Workflow automation'].map((t, i) => (
              <li key={t} style={{ '--i': i }}><Icon name="check" size={16} stroke={3} />{t}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Industries We Serve (15-industry scrollable showcase, 6 visible) ---------------- */
export function Industries() {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <section className="section section--soft" id="industries">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Industries We Serve"
            title={<>Web Solutions <span className="grad-text">Tailored to Your Industry</span></>}
            align="center"
          />
        </Reveal>

        <div className="ind-layout">
          {/* Left: Zero-copyright interactive deliverable preview card */}
          <div className="ind-stage" key={`stage-${current.title}`}>
            <div className="ind-preview">
              <div className="ind-preview__grid" aria-hidden="true" />
              <div className="ind-preview__top">
                <span className="ind-preview__dots" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="ind-preview__idx">
                  {String(active + 1).padStart(2, '0')} / {String(industries.length).padStart(2, '0')}
                </span>
              </div>

              <div className="ind-preview__head">
                <span className="ind-preview__icon">
                  <Icon name={current.icon} size={26} stroke={1.8} />
                </span>
                <div>
                  <span className="ind-preview__label">Key Deliverables</span>
                  <strong>{current.title}</strong>
                </div>
              </div>

              <ul className="ind-preview__list">
                {(current.features || []).map((feat, idx) => (
                  <li key={feat} style={{ '--i': idx }}>
                    <span className="ind-preview__check">
                      <Icon name="check" size={14} stroke={2.8} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center: Clean scrollable vertical list (~6 visible, hidden scrollbar) */}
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

          {/* Right: Active industry description & pill Learn More ↗ */}
          <div className="ind-content" key={`copy-${current.title}`}>
            <p className="ind-content__desc">{current.body}</p>
            <SectionLink href="#contact" className="ind-cta">
              Learn More
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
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
        <div className="v2-head">
          <Reveal variant="left">
            <span className="eyebrow">Proven Results</span>
            <h2 className="v2-h2">Outcomes that <span className="grad-text">drive revenue</span></h2>
          </Reveal>
          <Reveal variant="right">          <p>Selected engagements where we delivered measurable business impact and reliable, maintainable systems.</p></Reveal>
        </div>

        <Reveal variant="zoom">
          <Link to={`/case-studies/${featured.slug}`} className="v2-feat" style={{ '--hue': featured.hue }}>
            <div className="v2-feat__copy">
              <div className="v2-tags"><span>{featured.tag}</span><span>{featured.platforms.join(' · ')}</span></div>
              <h3>{featured.title}</h3>
              <p>{featured.summary}</p>
              <div className="v2-feat__metric"><strong>{featured.metric}</strong><span>{featured.metricLabel}</span></div>
              <span className="v2-more v2-more--light">View case study <Icon name="arrow" size={16} /></span>
            </div>
            <div className="v2-feat__art" aria-hidden="true">
              <div className="v2-feat__win"><i /><i /><i />
                <div><b /><b /><b /><em /></div>
              </div>
            </div>
          </Link>
        </Reveal>

        <div className="v2-work">
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 120}>
              <Link to={`/case-studies/${c.slug}`} className="v2-case" style={{ '--hue': c.hue }}>
                <div className="v2-case__top">
                  <span className="v2-case__logo">{c.title.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
                  <div className="v2-tags v2-tags--dark"><span>{c.tag}</span><span>{c.platforms[0]}</span></div>
                </div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="v2-case__foot">
                  <div className="v2-case__metric"><strong>{c.metric}</strong><span>{c.metricLabel}</span></div>
                  <span className="v2-case__go"><Icon name="arrow" size={18} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Clients marquee ---------------- */
export function Clients() {
  const rowA = clientsV2.slice(0, 6);
  const rowB = clientsV2.slice(6);
  const Logo = ({ name, i }) => (
    <span className="v2-client"><i style={{ '--h': i * 23 }} />{name}</span>
  );
  return (
    <section className="v2-clients">
      <div className="container">
        <Reveal as="p" className="v2-clients__title">Trusted by startups and growing businesses</Reveal>
      </div>
      <div className="marquee" style={{ '--speed': '32s' }}>
        <div className="marquee__track">{[...rowA, ...rowA, ...rowA, ...rowA].map((n, i) => <Logo key={i} name={n} i={i} />)}</div>
      </div>
      <div className="marquee marquee--reverse" style={{ '--speed': '36s' }}>
        <div className="marquee__track">{[...rowB, ...rowB, ...rowB, ...rowB].map((n, i) => <Logo key={i} name={n} i={i + 6} />)}</div>
      </div>
    </section>
  );
}

/* ---------------- Solutions + tech stack ---------------- */
export function SolutionsTech() {

  const [tab, setTab] = useState(tabs[0]);

  return (
    <section className="section section--dark v2-sol" id="solutions">
      <div className="v2-sol__glow" aria-hidden="true" />
      <div className="container">
        <div className="v2-sol__grid">
          <Reveal variant="left" className="v2-sol__intro">
            <span className="eyebrow">Solutions</span>
            <h2 className="v2-h2">{solutions.title}</h2>
            <p>{solutions.body}</p>
            <SectionLink href="#contact" className="btn btn--primary">Book a Strategy Call <Icon name="arrow" size={18} /></SectionLink>
          </Reveal>
          <div className="v2-sol__tiles">
            {solutions.items.map((s, i) => (
              <Reveal className="v2-sol__tile" key={s.label} delay={i * 60}>
                <Icon name={s.icon} size={26} stroke={1.7} />
                <span>{s.label}</span>
              </Reveal>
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

/* ---------------- Reviews carousel ---------------- */

export function Reviews() {
  const clients = [
    {
      name: "PARCO",
      logo: "/nyabix-website/parco-logo.png",
      style: { width: "155px", height: "65px" },
    },
    {
      name: "Pakistan State Oil",
      logo: "/nyabix-website/pso-logo.png",
      style: { width: "150px", height: "65px" },
    },
    // {
    //   name: "Saudi Cargo",
    //   logo: "/nyabix-website/saudi-cargo-logo.svg.webp",
    //   style: { width: "170px", height: "75px" },
    // },
    {
      name: "Indus Motors (IMC)",
      logo: "/nyabix-website/indus-motors-logo.jfif",
      style: { width: "145px", height: "70px" },
    },
    {
      name: "Moonshot Technologies",
      logo: "/nyabix-website/moonshot-logo.webp",
      style: { width: "195px", height: "90px" },
    },
  ];

  return (
    <section className="section clients-section" id="clients">
      <div className="container">

        <div className="v2-head clients-heading">
          <Reveal variant="left">
            <span className="eyebrow">Our Clients</span>
            <h2 className="v2-h2">
              Trusted by <span className="grad-text">Industry Leaders</span>
            </h2>
            <p>
              Building meaningful partnerships through technology,
              innovation, and reliable digital solutions.
            </p>
          </Reveal>
        </div>

        <div className="clients-marquee">
          <div className="clients-track">

            {[1, 2].map((group) => (
              <div
                className="clients-group"
                key={group}
                aria-hidden={group === 2 ? "true" : undefined}
              >
                {clients.map((client) => (
                  <div className="clients-logo" key={client.name}>
                    <img
                      src={client.logo}
                      alt={group === 1 ? client.name : ""}
                      loading="lazy"
                      style={{
                        ...client.style,
                        objectFit: "contain",
                        display: "block",
                        filter: "none",
                        opacity: 1,
                        transition: "transform 0.3s ease, filter 0.3s ease",
                      }}
                    />
                  </div>
                ))}
              </div>
            ))}

          </div>
        </div>

        <div className="clients-bottom">
          <span>Partnerships built on trust and excellence.</span>
        </div>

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
      from_name: formData.get('from_name'),
      from_email: formData.get('from_email'),
      phone: formData.get('phone') || 'Not provided',
      services: companyName ? `Company: ${companyName}` : 'General Contact Form',
      message: formData.get('message') || 'No project details provided',
      to_email: 'nyabix.tech@gmail.com',
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSent(true);
      form.reset();
    } catch (err) {
      console.error('Email sending failed:', err);
      setError('Unable to send your request. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="v2-contact" id="contact">
      <div className="container v2-contact__grid">
        <Reveal variant="left" className="v2-contact__info">
          <span className="eyebrow">Contact</span>
          <h2 className="v2-h2">Discuss your <span className="v2-hl">project</span></h2>
          <p>Share a brief outline and we'll provide a scoped consultation, timeline and next steps.</p>
          <ul>
            <li><span><Icon name="pin" size={18} /></span><div><small>Headquarters</small>{company.address}</div></li>
            <li><span><Icon name="phone" size={18} /></span><div><small>Call us</small><a href={company.phoneHref}><PhoneSwap /></a></div></li>
            <li><span><Icon name="mail" size={18} /></span><div><small>Email</small><a href={`mailto:${company.email}`}>{company.email}</a></div></li>
          </ul>
        </Reveal>
        <Reveal variant="right" className="v2-contact__card">
          {sent ? (
            <div className="v2-contact__done">
              <span><Icon name="check" size={32} stroke={3} /></span>
              <h3>Thank you!</h3>
              <p>We'll get back to you within one business day.</p>
              <button className="btn btn--outline" onClick={() => setSent(false)}>Send another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h3>Request a Consultation</h3>
              <div className="field-row">
                <label className="field"><input name="from_name" required placeholder=" " /><span>Full name</span></label>
                <label className="field"><input name="from_email" required type="email" placeholder=" " /><span>Email</span></label>
              </div>
              <div className="field-row">
                <label className="field"><input name="phone" type="tel" placeholder=" " /><span>Phone</span></label>
                <label className="field"><input name="company" placeholder=" " /><span>Company</span></label>
              </div>
              <label className="field"><textarea name="message" rows={4} required placeholder=" " /><span>Tell us about your project</span></label>
              <label className="pp__consent"><input type="checkbox" required /> I agree to be contacted about my request.</label>
              {error && <p role="alert" className="pp__error">{error}</p>}
              <button className="btn btn--primary" type="submit" disabled={loading}>
                {loading ? 'Sending...' : 'Submit'} {!loading && <Icon name="arrow" size={18} />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
