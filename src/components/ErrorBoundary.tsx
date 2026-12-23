import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Something unexpected happened.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFF6F3] flex items-center justify-center px-6">
          <div className="max-w-md w-full rounded-[24px] bg-white p-8 text-center shadow-[0_12px_32px_-12px_rgba(90,26,78,0.14)]">
            <h1 className="font-display text-2xl font-semibold text-[#5A1A4E] mb-3">
              Something went softly wrong
            </h1>
            <p className="text-sm text-[#654E61] leading-relaxed mb-6">
              Please refresh the page to continue exploring GlowWithGargi.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-full bg-[#5A1A4E] text-white text-sm font-medium hover:bg-[#43113A] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
