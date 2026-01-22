
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  // Making children optional avoids the "missing in type {}" error in JSX usage
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * ErrorBoundary component to catch errors in the component tree.
 * Uses public class fields for state and correctly typed generic Component inheritance.
 */
// Fix: Using the named Component import directly ensures inherited members like 'props' are correctly typed and recognized by TypeScript.
class ErrorBoundary extends Component<Props, State> {
  // Use class property instead of constructor for cleaner state initialization
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to console
    console.error('Uncaught error:', error, errorInfo);
  }

  public render(): ReactNode {
    // Destructure state and props to improve type inference and ensure clean access to instance properties
    const { hasError } = this.state;
    const { children, fallback } = this.props;

    if (hasError) {
      return fallback || (
        <div className="min-h-[400px] flex items-center justify-center bg-dark-900 border border-gray-800 rounded-3xl m-4 text-center p-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Something went wrong</h2>
            <p className="text-gray-400 mb-6">The component failed to load. This might be due to a rendering or animation error.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-brand-500 text-black font-bold uppercase tracking-widest text-sm rounded hover:bg-white transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    // Return children or null if undefined, using the destructured variable to satisfy type checking
    return children || null;
  }
}

export default ErrorBoundary;
