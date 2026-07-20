import React from 'react';

import { ErrorFallback } from '@/components/ErrorFallback';

/**
 * The ONE sanctioned class component in the codebase. React has no hook
 * equivalent for componentDidCatch/getDerivedStateFromError as of this
 * writing — error boundaries must be class components. Every other
 * component in Forge is functional.
 *
 * Catches unhandled render-time errors anywhere below it in the tree and
 * shows the Design Bible Error State template instead of a blank/crashed
 * screen. Does NOT catch errors inside event handlers or async code —
 * those are handled per-screen via TanStack Query's error state.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Sentry wiring lands in a later phase (Platform Hardening / Phase 22).
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught an error:', error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          title="Forge hit a snag"
          message="Something unexpected happened. Let's try that again."
          onRetry={this.handleRetry}
        />
      );
    }
    return this.props.children;
  }
}
