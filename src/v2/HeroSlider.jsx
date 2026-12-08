import { useEffect, useRef, useState } from 'react';
import { slides, heroBackgrounds } from '../data/homeV2';
import Icon from '../components/Icon';
import SectionLink from '../components/SectionLink';
import HeroFlow from './HeroFlow';
import './HeroSlider.css';

const DURATION = 6500;
const BG_DURATION = 5000;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [bgIndex, setBgIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);
  const total = slides.length;
  const bgTotal = heroBackgrounds.length;
  const go = (i) => setIndex((i + total) % total);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  // Background photos rotate on their own, continuously (not tied to slides or hover)
  useEffect(() => {
    const t = setInterval(() => setBgIndex((i) => (i + 1) % bgTotal), BG_DURATION);
    return () => clearInterval(t);
  }, [bgTotal]);

  return (
    <section
      className="hs"
      id="top"
      style={{ '--hue': slides[index].hue }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="hs__bg" aria-hidden="true">
        {heroBackgrounds.map((b, i) => (
          <div
            key={b.src}
            className={`hs__photo ${i === bgIndex ? 'is-active' : ''}`}
            style={{
              backgroundImage: `url("${b.src}")`,
              backgroundPosition: b.pos || 'center',
            }}
          />
        ))}
        <div className="hs__glow" />
        <div className="hs__scrim" />
        <div className="hs__mesh" />
      </div>

      <div className="container hs__stage">
        {slides.map((s, i) => (
          <div className={`hs__slide ${i === index ? 'is-active' : ''}`} key={s.title} aria-hidden={i !== index}>
            <div className="hs__copy">
              <span className="hs__kicker">{s.kicker}</span>
              <h1>{s.title}</h1>
              <p>{s.body}</p>
              <div className="hs__ctas">
                <SectionLink href="#contact" className="btn btn--primary" tabIndex={i === index ? 0 : -1}>{s.primary} <Icon name="arrow" size={18} /></SectionLink>
                <SectionLink href="#work" className="btn btn--ghost" tabIndex={i === index ? 0 : -1}>See Our Work</SectionLink>
              </div>
            </div>
          </div>
        ))}

        <div className="hs__flow">
          <HeroFlow />
        </div>
      </div>

      <div className="container hs__controls">
        <div className="hs__dots" role="tablist" aria-label="Slides">
          {slides.map((s, i) => (
            <button
              key={s.title} role="tab" aria-selected={i === index} aria-label={`Slide ${i + 1}`}
              className={`hs__dot ${i === index ? 'is-active' : ''}`} onClick={() => go(i)}
            >
              <span className="hs__dot-label">{s.kicker}</span>
              <i>{i === index && <b style={{ animationDuration: `${DURATION}ms`, animationPlayState: paused ? 'paused' : 'running' }} />}</i>
            </button>
          ))}
        </div>
        <div className="hs__arrows">
          <span className="hs__count"><b>{String(index + 1).padStart(2, '0')}</b> / {String(total).padStart(2, '0')}</span>
          <button onClick={() => go(index - 1)} aria-label="Previous slide"><Icon name="arrowLeft" size={20} /></button>
          <button onClick={() => go(index + 1)} aria-label="Next slide"><Icon name="arrow" size={20} /></button>
        </div>
      </div>
    </section>
  );
}
