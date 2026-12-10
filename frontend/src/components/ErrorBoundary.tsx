import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Unhandled render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col justify-center bg-loom text-cotton px-6 sm:px-12">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">Something went wrong</h1>
          <p className="text-loom-muted text-lg mb-8 max-w-md">
            An unexpected error occurred. Please reload the page to continue exploring Kirati heritage.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary self-start"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
