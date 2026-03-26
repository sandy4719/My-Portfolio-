import React, { ErrorInfo, ReactNode } from "react";
import { Terminal, RefreshCw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = {
    hasError: false,
    error: null
  };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#030303] flex items-center justify-center p-6 font-mono">
          <div className="max-w-md w-full border border-red-500/20 bg-red-500/5 p-8 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3 mb-6 text-red-400">
              <Terminal className="w-6 h-6" />
              <h1 className="text-xl font-bold tracking-tighter uppercase">System Error</h1>
            </div>
            <p className="text-white/60 mb-8 leading-relaxed">
              A critical error occurred while initializing the interface. The system has been halted to prevent further instability.
            </p>
            <div className="bg-black/40 p-4 rounded-lg border border-white/5 mb-8 overflow-auto max-h-32">
              <code className="text-xs text-red-300/80">
                {this.state.error?.message || "Unknown error"}
              </code>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-4 bg-red-500 text-black font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-400 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Reboot System
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}

export default ErrorBoundary;
