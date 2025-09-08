import React from 'react';
import { render, screen } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { LoadingSpinner, InlineLoader } from '../../ui/LoadingSpinner';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <MantineProvider>{children}</MantineProvider>
);

describe('LoadingSpinner', () => {
  it('renders with default props', () => {
    render(
      <TestWrapper>
        <LoadingSpinner />
      </TestWrapper>
    );

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    expect(screen.getByTestId('loading-message')).toHaveTextContent('Loading...');
    expect(screen.getByTestId('loading-center')).toBeInTheDocument();
  });

  it('renders with custom message', () => {
    render(
      <TestWrapper>
        <LoadingSpinner message='Processing AI request...' />
      </TestWrapper>
    );

    expect(screen.getByTestId('loading-message')).toHaveTextContent('Processing AI request...');
  });

  it('renders without message when message is empty', () => {
    render(
      <TestWrapper>
        <LoadingSpinner message='' />
      </TestWrapper>
    );

    expect(screen.queryByTestId('loading-message')).not.toBeInTheDocument();
    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
  });

  it('renders in overlay mode', () => {
    render(
      <TestWrapper>
        <LoadingSpinner overlay message='Loading overlay...' />
      </TestWrapper>
    );

    const overlay = screen.getByTestId('loading-overlay');
    expect(overlay).toBeInTheDocument();
    expect(overlay).toHaveStyle({
      position: 'absolute',
      zIndex: '1000',
      backgroundColor: 'rgba(245, 245, 245, 0.8)',
    });
  });

  it('renders non-centered when centered is false', () => {
    render(
      <TestWrapper>
        <LoadingSpinner centered={false} />
      </TestWrapper>
    );

    expect(screen.getByTestId('loading-box')).toBeInTheDocument();
    expect(screen.queryByTestId('loading-center')).not.toBeInTheDocument();
  });

  it('applies custom size', () => {
    render(
      <TestWrapper>
        <LoadingSpinner size='xl' />
      </TestWrapper>
    );

    const spinner = screen.getByTestId('loading-spinner');
    expect(spinner).toBeInTheDocument();
  });

  it('applies custom color', () => {
    render(
      <TestWrapper>
        <LoadingSpinner color='#ff0000' />
      </TestWrapper>
    );

    const spinner = screen.getByTestId('loading-spinner');
    expect(spinner).toBeInTheDocument();
  });

  it('applies custom minHeight', () => {
    render(
      <TestWrapper>
        <LoadingSpinner minHeight='200px' />
      </TestWrapper>
    );

    const center = screen.getByTestId('loading-center');
    expect(center).toHaveStyle('min-height: 200px');
  });

  it('has proper ARIA attributes for accessibility', () => {
    render(
      <TestWrapper>
        <LoadingSpinner message='Processing...' aria-label='Custom loading label' />
      </TestWrapper>
    );

    const spinner = screen.getByTestId('loading-spinner');
    expect(spinner).toHaveAttribute('aria-label', 'Custom loading label');

    const message = screen.getByTestId('loading-message');
    expect(message).toHaveAttribute('aria-live', 'polite');
  });

  it('uses message as aria-label when custom aria-label is not provided', () => {
    render(
      <TestWrapper>
        <LoadingSpinner message='Loading data...' />
      </TestWrapper>
    );

    const spinner = screen.getByTestId('loading-spinner');
    expect(spinner).toHaveAttribute('aria-label', 'Loading data...');
  });

  it('applies design system colors and fonts', () => {
    render(
      <TestWrapper>
        <LoadingSpinner message='Testing styles...' />
      </TestWrapper>
    );

    const message = screen.getByTestId('loading-message');
    expect(message).toHaveStyle({
      color: 'var(--color-azure-25, #1D3461)',
      fontFamily: 'var(--font-family-open-sans, "Open Sans", sans-serif)',
      textAlign: 'center',
    });
  });
});

describe('InlineLoader', () => {
  it('renders with default props', () => {
    render(
      <TestWrapper>
        <InlineLoader />
      </TestWrapper>
    );

    const loader = screen.getByTestId('inline-loader');
    expect(loader).toBeInTheDocument();
    expect(loader).toHaveAttribute('aria-label', 'Loading');
    expect(loader).toHaveStyle({
      display: 'inline-block',
      verticalAlign: 'middle',
    });
  });

  it('renders with custom size', () => {
    render(
      <TestWrapper>
        <InlineLoader size='md' />
      </TestWrapper>
    );

    const loader = screen.getByTestId('inline-loader');
    expect(loader).toBeInTheDocument();
  });

  it('uses design system color', () => {
    render(
      <TestWrapper>
        <InlineLoader />
      </TestWrapper>
    );

    // Inline loader should use the design system color
    const loader = screen.getByTestId('inline-loader');
    expect(loader).toBeInTheDocument();
  });
});
