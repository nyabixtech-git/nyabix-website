import './CaseMockup.css';

/**
 * Data-driven case study briefing card replacing generic browser/phone mockups.
 * Renders real project metadata, impact highlights, and tech stack for every case study.
 */
export default function CaseMockup({ variant = 'overview', title = '', data = null }) {
  const tag = data?.tag || 'Enterprise Delivery';
  const industry = data?.industry || 'Enterprise';
  const timeline = data?.timeline || '';
  const platforms = data?.platforms || [];
  const results = (data?.results || []).slice(0, 3);
  const features = (data?.solution?.features || []).slice(0, 4);
  const techItems = (data?.tech || [])
    .flatMap((group) => group.items || [])
    .map((item) => item.name)
    .slice(0, 6);

  if (variant === 'pipeline' && features.length > 0) {
    return (
      <div className="cm-card cm-card--pipeline" aria-label="Solution delivery architecture">
        <div className="cm-head">
          <span className="cm-kicker">Architecture &amp; Flow</span>
          <span className="cm-status">
            <i aria-hidden="true" />
            Verified
          </span>
        </div>
        <div className="cm-pipeline">
          {features.map((feat, i) => (
            <div className="cm-step" key={feat.title}>
              <span className="cm-step__num">{String(i + 1).padStart(2, '0')}</span>
              <div className="cm-step__body">
                <strong>{feat.title}</strong>
                <span>{feat.body}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="cm-card" aria-label={`${title} project snapshot`}>
      <div className="cm-head">
        <span className="cm-kicker">{tag}</span>
        <span className="cm-status">
          <i aria-hidden="true" />
          Delivered
        </span>
      </div>

      <div className="cm-body">
        <div className="cm-meta">
          <div>
            <small>Industry</small>
            <strong>{industry}</strong>
          </div>
          {timeline && (
            <div>
              <small>Timeline</small>
              <strong>{timeline}</strong>
            </div>
          )}
        </div>

        {results.length > 0 && (
          <div className="cm-metrics">
            {results.map((r) => (
              <div className="cm-metric" key={r.label}>
                <strong>{r.text ?? `${r.value}${r.suffix || ''}`}</strong>
                <span>{r.label}</span>
              </div>
            ))}
          </div>
        )}

        {techItems.length > 0 && (
          <div className="cm-stack">
            <small>Core Stack</small>
            <div className="cm-chips">
              {techItems.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </div>
          </div>
        )}

        {platforms.length > 0 && (
          <div className="cm-foot">
            <span>Platforms</span>
            <strong>{platforms.join(' · ')}</strong>
          </div>
        )}
      </div>
    </div>
  );
}
