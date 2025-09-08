import React from 'react';
import { Loader, Text, Center, Box, Stack } from '@mantine/core';

interface LoadingSpinnerProps {
  /** Loading message to display */
  message?: string;
  /** Size of the spinner */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
  /** Whether to center the spinner */
  centered?: boolean;
  /** Custom color for the spinner */
  color?: string;
  /** Overlay mode - covers the parent container */
  overlay?: boolean;
  /** Minimum height for the loading area */
  minHeight?: number | string;
  /** ARIA label for accessibility */
  'aria-label'?: string;
}

/**
 * LoadingSpinner Component
 *
 * Displays a loading spinner with optional message for AI operations and async processes.
 *
 * Features:
 * - WCAG 2.1 AA compliant loading states
 * - Screen reader friendly with proper ARIA labels
 * - Mobile-first responsive design
 * - Consistent with existing design system colors
 * - Overlay mode for covering content during loading
 * - Customizable sizes and messages
 */
export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = 'Loading...',
  size = 'md',
  centered = true,
  color = 'var(--color-azure-25)',
  overlay = false,
  minHeight = 'auto',
  'aria-label': ariaLabel,
}) => {
  const spinnerElement = (
    <Stack gap='md' align='center'>
      <Loader
        size={size}
        color={color}
        aria-label={ariaLabel || message}
        data-testid='loading-spinner'
      />
      {message && (
        <Text
          size='sm'
          style={{
            color: 'var(--color-azure-25, #1D3461)',
            fontFamily: 'var(--font-family-open-sans, "Open Sans", sans-serif)',
            textAlign: 'center',
          }}
          aria-live='polite'
          data-testid='loading-message'
        >
          {message}
        </Text>
      )}
    </Stack>
  );

  if (overlay) {
    return (
      <Box
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(245, 245, 245, 0.8)', // Semi-transparent overlay
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 'var(--border-radius-md, 16px)',
        }}
        data-testid='loading-overlay'
      >
        {spinnerElement}
      </Box>
    );
  }

  if (centered) {
    return (
      <Center
        style={{
          minHeight,
          padding: 'var(--item-spacing-l, 32px)',
        }}
        data-testid='loading-center'
      >
        {spinnerElement}
      </Center>
    );
  }

  return (
    <Box
      style={{
        minHeight,
        padding: 'var(--item-spacing-s, 16px)',
      }}
      data-testid='loading-box'
    >
      {spinnerElement}
    </Box>
  );
};

/**
 * Inline LoadingSpinner for use within components
 */
export const InlineLoader: React.FC<{ size?: 'xs' | 'sm' | 'md' }> = ({ size = 'sm' }) => (
  <Loader
    size={size}
    color='var(--color-azure-25)'
    style={{ display: 'inline-block', verticalAlign: 'middle' }}
    aria-label='Loading'
    data-testid='inline-loader'
  />
);

export default LoadingSpinner;
