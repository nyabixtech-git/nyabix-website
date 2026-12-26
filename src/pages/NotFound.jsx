import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page not found | NYABIX';
  }, []);

  return (
    <main
      id="main-content"
      style={{
        minHeight: 'calc(100vh - 80px)',
        display: 'grid',
        placeItems: 'center',
        padding: '120px 24px 80px',
        background: '#111827',
        color: '#FFFFFF',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <p
          style={{
            margin: '0 0 12px',
            fontSize: 'clamp(56px, 10vw, 96px)',
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: '-0.04em',
            color: '#FF8A00',
          }}
        >
          404
        </p>
        <h1
          style={{
            margin: '0 0 14px',
            fontSize: 'clamp(28px, 4.5vw, 44px)',
            fontWeight: 600,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
          }}
        >
          We couldn&apos;t find that page
        </h1>
        <p
          style={{
            margin: '0 auto 32px',
            maxWidth: 440,
            fontSize: 16,
            lineHeight: 1.6,
            color: 'rgba(255, 255, 255, 0.78)',
          }}
        >
          It may have moved or the URL might be incorrect. Head back home to continue exploring.
        </p>
        <Link to="/" className="btn btn--primary">Back to Home</Link>
      </div>
    </main>
  );
}
