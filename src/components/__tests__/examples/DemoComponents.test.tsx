/**
 * Comprehensive tests for DemoComponents module
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { describe, it, expect } from '@jest/globals';
import { ComponentSystemDemo } from '../../examples/DemoComponents';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <MantineProvider>{children}</MantineProvider>
);

describe('DemoComponents module', () => {
  it('exports ComponentSystemDemo component', async () => {
    const module = await import('../../examples/DemoComponents');
    expect(module.ComponentSystemDemo).toBeDefined();
    expect(typeof module.ComponentSystemDemo).toBe('function');
  });

  it('has default export', async () => {
    const module = await import('../../examples/DemoComponents');
    expect(module.default).toBeDefined();
    expect(typeof module.default).toBe('function');
  });

  it('component has proper display name', async () => {
    const { ComponentSystemDemo } = await import('../../examples/DemoComponents');
    expect(ComponentSystemDemo.name).toBe('ComponentSystemDemo');
  });

  it('renders main demo component with all sections', () => {
    render(
      <TestWrapper>
        <ComponentSystemDemo />
      </TestWrapper>
    );

    expect(screen.getByText('UI Component System Demo')).toBeTruthy();
    expect(screen.getByText('Loading States Demo')).toBeTruthy();
    expect(screen.getByText('Error Handling Demo')).toBeTruthy();
    expect(screen.getByText('Design System Integration')).toBeTruthy();
  });

  it('loading demo works correctly', async () => {
    render(
      <TestWrapper>
        <ComponentSystemDemo />
      </TestWrapper>
    );

    const simulateButton = screen.getByText('Simulate AI Request');

    // Click to start loading
    fireEvent.click(simulateButton);

    // Should show loading state immediately
    expect(screen.getByText('Processing...')).toBeTruthy();
    expect(screen.getByText('Processing AI request...')).toBeTruthy();

    // Check if button is disabled (the button text changes when loading)
    expect(screen.getByText('Processing...')).toBeTruthy();
  });

  it('error boundary demo toggles error state', () => {
    render(
      <TestWrapper>
        <ComponentSystemDemo />
      </TestWrapper>
    );

    const errorButton = screen.getByText('Trigger Error');

    // Initial state - no error
    expect(screen.getByText('Component working correctly!')).toBeTruthy();
    expect(errorButton.textContent).toBe('Trigger Error');

    // Click to trigger error
    fireEvent.click(errorButton);

    // Should show error state - error boundary catches the error
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(screen.getByText('Fix Component')).toBeTruthy();

    // Click to fix error - this resets the error boundary
    const fixButton = screen.getByText('Fix Component');
    fireEvent.click(fixButton);

    // Should return to working state
    expect(screen.getByText('Component working correctly!')).toBeTruthy();
    expect(screen.getByText('Trigger Error')).toBeTruthy();
  });

  it('displays design system features', () => {
    render(
      <TestWrapper>
        <ComponentSystemDemo />
      </TestWrapper>
    );

    expect(screen.getByText(/Colors: var\(--color-azure-25\)/)).toBeTruthy();
    expect(screen.getByText(/Fonts: var\(--font-family-roboto\)/)).toBeTruthy();
    expect(screen.getByText(/Spacing: var\(--item-spacing-\*\)/)).toBeTruthy();
    expect(screen.getByText(/WCAG 2.1 AA compliant/)).toBeTruthy();
  });
});
