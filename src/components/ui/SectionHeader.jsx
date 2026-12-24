import './ui.css';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className = '',
}) {
  return (
    <div
      className={`ui-sec-head ui-sec-head--${align} ui-sec-head--${tone} ${className}`.trim()}
    >
      <div className="ui-sec-head__copy">
        {eyebrow && <span className="ui-sec-head__eyebrow">{eyebrow}</span>}
        {title && <h2 className="ui-sec-head__title">{title}</h2>}
      </div>
      {description && <p className="ui-sec-head__desc">{description}</p>}
    </div>
  );
}
