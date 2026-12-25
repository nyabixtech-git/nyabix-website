import './ui.css';

export default function Badge({
  children,
  variant = 'neutral',
  size = 'sm',
  className = '',
  ...rest
}) {
  return (
    <span
      className={`ui-badge ui-badge--${variant} ui-badge--${size} ${className}`.trim()}
      {...rest}
    >
      {children}
    </span>
  );
}
