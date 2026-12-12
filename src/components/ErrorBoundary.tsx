import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RotateCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  /** Clear the error automatically when the route changes. */
  resetKey: string;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * App-level safety net: a render error in one screen no longer blanks the
 * whole app. The panel names the failing screen so the problem is visible
 * instead of silently resetting to the homepage.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Screen error:', error, info.componentStack);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.error) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="glass-panel w-full max-w-md rounded-2xl p-8 text-center shadow-panel">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10">
            <AlertTriangle className="h-7 w-7 text-red-400" />
          </span>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-white">Something went off-track</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            This screen hit an unexpected error. Your auction state could not be preserved —
            you can retry the screen or head back to the homepage.
          </p>
          <p className="mt-4 rounded-lg border border-white/10 bg-night-900/70 px-3 py-2 text-left font-mono text-[11px] text-red-300">
            {this.state.error.message || 'Unknown error'}
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button
              onClick={() => this.setState({ error: null })}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-500/40 bg-gold-500/5 px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-gold-300 transition hover:bg-gold-500/15"
            >
              <RotateCw className="h-4 w-4" /> Try again
            </button>
            <a
              href="#/"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-slate-300 transition hover:bg-white/5"
            >
              <Home className="h-4 w-4" /> Homepage
            </a>
          </div>
        </div>
      </div>
    );
  }
}
