import { useState } from 'react';
import {
  ErrorBoundary,
  LoadingSpinner,
  ResponsiveContainer,
  Button,
  Paper,
  Title,
  Text,
  Stack,
  Group,
} from '../index';

/**
 * Demo Components
 *
 * Showcases the new UI component system integration with existing design patterns.
 * This demonstrates how future AI-powered features will use the component system.
 */

// Component that can throw errors for testing ErrorBoundary
const ErrorProneComponent = ({ shouldError }: { shouldError: boolean }) => {
  if (shouldError) {
    throw new Error('Demo error for testing ErrorBoundary');
  }
  return <Text>Component working correctly!</Text>;
};

// Loading simulation component
const LoadingDemo = () => {
  const [isLoading, setIsLoading] = useState(false);

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000);
  };

  return (
    <Paper p='lg' style={{ position: 'relative' }}>
      <Stack gap='md'>
        <Title order={3}>Loading States Demo</Title>
        <Text>Demonstrates loading patterns for AI operations</Text>

        <Button onClick={simulateLoading} disabled={isLoading}>
          {isLoading ? 'Processing...' : 'Simulate AI Request'}
        </Button>

        {isLoading && <LoadingSpinner message='Processing AI request...' overlay />}
      </Stack>
    </Paper>
  );
};

// Error boundary demonstration
const ErrorBoundaryDemo = () => {
  const [shouldError, setShouldError] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const toggleError = () => {
    if (shouldError) {
      // When fixing, reset the error boundary by changing its key
      setShouldError(false);
      setResetKey(prev => prev + 1);
    } else {
      // When triggering error, just set shouldError to true
      setShouldError(true);
    }
  };

  return (
    <Paper p='lg'>
      <Stack gap='md'>
        <Title order={3}>Error Handling Demo</Title>
        <Text>Demonstrates graceful error handling for AI operations</Text>

        <Group>
          <Button onClick={toggleError} variant={shouldError ? 'filled' : 'outline'}>
            {shouldError ? 'Fix Component' : 'Trigger Error'}
          </Button>
        </Group>

        <ErrorBoundary key={resetKey}>
          <ErrorProneComponent shouldError={shouldError} />
        </ErrorBoundary>
      </Stack>
    </Paper>
  );
};

// Main demo component
export const ComponentSystemDemo = () => {
  return (
    <ResponsiveContainer size='md'>
      <Stack gap='xl' style={{ padding: 'var(--item-spacing-l, 32px)' }}>
        <div>
          <Title order={1} style={{ color: 'var(--color-azure-25, #1D3461)' }}>
            UI Component System Demo
          </Title>
          <Text size='lg' c='dimmed'>
            Showcasing Mantine integration with existing design system
          </Text>
        </div>

        <LoadingDemo />
        <ErrorBoundaryDemo />

        <Paper p='lg'>
          <Stack gap='md'>
            <Title order={3}>Design System Integration</Title>
            <Text>These components use the existing CSS variables and design patterns:</Text>
            <Stack gap='xs'>
              <Text size='sm'>• Colors: var(--color-azure-25), var(--color-white-solid)</Text>
              <Text size='sm'>
                • Fonts: var(--font-family-roboto), var(--font-family-open-sans)
              </Text>
              <Text size='sm'>• Spacing: var(--item-spacing-*)</Text>
              <Text size='sm'>• Border radius: var(--border-radius-*)</Text>
              <Text size='sm'>• WCAG 2.1 AA compliant (44px touch targets, proper contrast)</Text>
            </Stack>
          </Stack>
        </Paper>
      </Stack>
    </ResponsiveContainer>
  );
};

export default ComponentSystemDemo;
