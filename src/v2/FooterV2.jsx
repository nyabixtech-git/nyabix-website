import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/nyabix-logo.png';
import { footerV2, locations } from '../data/homeV2';
import { company } from '../data/content';
import Icon from '../components/Icon';
import SectionLink from '../components/SectionLink';
import PhoneSwap from '../components/PhoneSwap';
import './FooterV2.css';

export default function FooterV2() {
  const [showTop, setShowTop] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="ft">
      <div className="container">
        <div className="ft__cta">
          <h2>Ready to accelerate with AI?</h2>
          {/* <SectionLink href="#contact" className="btn btn--primary">Book a Strategy Call <Icon name="arrow" size={18} /></SectionLink> */}
        </div>

        <div className="ft__top">
          <div className="ft__brand">
            {/* <Link to="/" className="ft__logo" onClick={() => pathname === '/' && toTop()}><img src={logo} alt="NYABIX" /></Link> */}
            <p>Performance-led AI consultancy helping enterprise leaders ship faster, convert more, and scale with confidence.</p>
            <ul className="ft__contact">
              <li><Icon name="pin" size={16} />{company.address}</li>
              <li><Icon name="mail" size={16} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><Icon name="phone" size={16} /><a href={company.phoneHref}><PhoneSwap /></a></li>
            </ul>
          </div>
          {footerV2.map((col) => (
            <div className="ft__col" key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => <li key={l.label}><SectionLink href={l.href}>{l.label}</SectionLink></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="ft__locs">
          <span>We work with clients in</span>
          <div>
            {locations.map((l) => (
              <b key={l}>
                {l === 'United States' && (
                  <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" style={{ borderRadius: 2, flexShrink: 0 }}>
                    <rect width="18" height="12" fill="#B22234" />
                    <path d="M0 1.85h18M0 3.7h18M0 5.54h18M0 7.38h18M0 9.23h18M0 11.08h18" stroke="#fff" strokeWidth="0.92" />
                    <rect width="7.2" height="6.46" fill="#3C3B6E" />
                  </svg>
                )}
                {l === 'Pakistan' && (
                  <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" style={{ borderRadius: 2, flexShrink: 0 }}>
                    <rect width="18" height="12" fill="#01411C" />
                    <rect width="4.5" height="12" fill="#fff" />
                    <circle cx="11.4" cy="6" r="3.1" fill="#fff" />
                    <circle cx="12.3" cy="5.3" r="2.7" fill="#01411C" />
                    <polygon points="12.9,3.9 13.2,4.9 14.2,4.9 13.4,5.5 13.7,6.5 12.9,5.9 12.1,6.5 12.4,5.5 11.6,4.9 12.6,4.9" fill="#fff" />
                  </svg>
                )}
                {l}
              </b>
            ))}
          </div>
        </div>

        <div className="ft__bottom">
          <p>© {new Date().getFullYear()} NYABIX. All rights reserved.</p>
          <div className="ft__legal">
            <a href="#">Privacy Policy</a>{/* TODO: link your policy page */}
            <a href="#">Terms of Service</a>
          </div>
          <div className="ft__social">
            {['linkedin', 'x', 'facebook', 'instagram'].map((s) => (
              <a href="#" key={s} aria-label={s}><Icon name={s} size={17} /></a>
            ))}
          </div>
        </div>
      </div>

      <button className={`to-top ${showTop ? 'is-shown' : ''}`} onClick={toTop} aria-label="Back to top">
        <Icon name="arrow" size={20} style={{ transform: 'rotate(-90deg)' }} />
      </button>
    </footer>
  );
}
