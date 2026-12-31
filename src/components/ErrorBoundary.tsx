import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error.',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Kindora runtime error:', error, info)
  }

  private handleReload = () => {
    this.setState({ hasError: false, message: '' })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            background: '#f4f7fc',
            color: '#1e1b4b',
            fontFamily: 'system-ui, sans-serif',
            gap: '12px',
          }}
        >
          <h1 style={{ margin: 0, fontSize: '1.35rem' }}>Kindora hit an error</h1>
          <p style={{ margin: 0, color: '#52607a', maxWidth: '32ch' }}>{this.state.message}</p>
          <button
            type="button"
            onClick={this.handleReload}
            style={{
              minHeight: '48px',
              padding: '10px 22px',
              borderRadius: '9999px',
              border: 'none',
              background: '#6d28d9',
              color: '#ffffff',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Reload App
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
