import { Component, ErrorInfo, ReactNode } from 'react';
import { Container, Text, Button, Box, Alert } from '@mantine/core';
import { IconAlertTriangle, IconRefresh } from '@tabler/icons-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error?: Error;
}

/**
 * ErrorBoundary Component
 *
 * Catches JavaScript errors anywhere in the child component tree,
 * logs those errors, and displays a fallback UI instead of the component tree that crashed.
 *
 * Features:
 * - WCAG 2.1 AA compliant error messaging
 * - Customizable fallback UI
 * - Error reporting capability
 * - Retry functionality
 * - Mobile-first responsive design
 */
export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Call onError callback if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Log error details for debugging (development only)
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI
      return (
        <Container size='sm' style={{ padding: 'var(--item-spacing-l, 32px)' }}>
          <Box
            style={{
              textAlign: 'center',
              padding: 'var(--item-spacing-l, 32px)',
              backgroundColor: 'var(--color-white-solid, #FFF)',
              borderRadius: 'var(--border-radius-md, 16px)',
              boxShadow: '10px 10px 20px 0 rgba(0, 0, 0, 0.10)',
            }}
          >
            <Alert
              icon={<IconAlertTriangle size={24} />}
              title='Something went wrong'
              color='red'
              variant='light'
              style={{ marginBottom: 'var(--item-spacing-m, 28px)' }}
            >
              <Text size='sm' style={{ marginBottom: 'var(--item-spacing-s, 16px)' }}>
                We encountered an unexpected error. This has been logged for our team to
                investigate.
              </Text>

              {this.state.error && (
                <Text size='xs' c='dimmed' style={{ fontFamily: 'monospace' }}>
                  Error: {this.state.error.message}
                </Text>
              )}
            </Alert>

            <Button
              onClick={this.handleRetry}
              leftSection={<IconRefresh size={16} />}
              variant='outline'
              style={{
                borderColor: 'var(--color-azure-25, #1D3461)',
                color: 'var(--color-azure-25, #1D3461)',
                minHeight: '44px', // WCAG touch target requirement
              }}
            >
              Try Again
            </Button>
          </Box>
        </Container>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
