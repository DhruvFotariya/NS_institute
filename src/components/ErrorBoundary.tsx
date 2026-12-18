import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary:', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7FAFD] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#D8E4EE] rounded-xl p-8">
            <h1 className="font-display text-2xl font-semibold text-[#0F2438] mb-3">
              Something needs a refresh
            </h1>
            <p className="text-sm text-[#425669] leading-relaxed mb-5">
              We ran into an unexpected issue while loading this view. You can reload the page or
              return to the home screen.
            </p>
            <p className="text-xs font-mono text-[#5B7083] bg-[#F0F6FA] p-3 rounded-lg mb-6 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors"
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
