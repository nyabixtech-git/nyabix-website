import React from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          id="main-content"
          style={{
            minHeight: '70vh',
            display: 'grid',
            placeItems: 'center',
            padding: '48px 24px',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: 480 }}>
            <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: 12 }}>
              Something went wrong
            </h1>
            <p style={{ marginBottom: 24, color: 'var(--ink-2, #4b5563)' }}>
              An unexpected error occurred while loading this page. Please refresh or return to the homepage.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => window.location.reload()}
              >
                Reload page
              </button>
              <Link
                to="/"
                className="btn btn--outline"
                onClick={() => this.setState({ hasError: false })}
              >
                Back to home
              </Link>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
