import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  title?: string;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Error inesperado de renderizado.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[NEURO X ErrorBoundary]', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="nx-panel" role="alert" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--status-danger)', marginBottom: 8 }}>
            <AlertTriangle size={20} />
            <strong>{this.props.title ?? 'Se produjo un error al renderizar esta vista'}</strong>
          </div>
          <p className="nx-secondary" style={{ fontSize: '0.86rem', margin: '0 0 14px' }}>
            {this.state.message}
          </p>
          <button
            type="button"
            className="nx-btn nx-btn-sm"
            onClick={() => this.setState({ hasError: false, message: '' })}
          >
            <RotateCcw size={14} /> Reintentar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
