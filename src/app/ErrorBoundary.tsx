import { Component, type ErrorInfo, type ReactNode } from 'react';
import { email } from '@/lib/config';

interface Props {
  readonly children: ReactNode;
}

interface State {
  readonly hasError: boolean;
}

/** Shows a short, kind message instead of a blank page if something in the page crashes. */
class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Page crashed', error, info.componentStack);
  }

  override render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <main className="fillHeight" style={{ display: 'grid', placeContent: 'center' }}>
        <h1>Something went wrong on this page.</h1>
        <p>
          Try reloading. If it keeps happening, you can still reach me at{' '}
          <a href={`mailto:${email}`}>{email}</a>.
        </p>
      </main>
    );
  }
}

export default ErrorBoundary;
