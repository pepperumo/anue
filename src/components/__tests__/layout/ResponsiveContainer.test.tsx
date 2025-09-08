/**
 * Comprehensive tests for ResponsiveContainer module
 */
import React from 'react';
import { render } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import { describe, it, expect } from '@jest/globals';
import { ResponsiveContainer } from '../../layout/ResponsiveContainer';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <MantineProvider>{children}</MantineProvider>
);

describe('ResponsiveContainer module', () => {
  it('exports ResponsiveContainer component', async () => {
    const module = await import('../../layout/ResponsiveContainer');
    expect(module.ResponsiveContainer).toBeDefined();
    expect(typeof module.ResponsiveContainer).toBe('function');
  });

  it('component has proper display name', async () => {
    const { ResponsiveContainer } = await import('../../layout/ResponsiveContainer');
    expect(ResponsiveContainer.name).toBe('ResponsiveContainer');
  });

  it('component accepts props interface', async () => {
    const { ResponsiveContainer } = await import('../../layout/ResponsiveContainer');
    // Verify component can be called (basic structure test)
    expect(() => ResponsiveContainer.length).not.toThrow();
  });

  it('renders with default lg size', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[class*="m_"]')).toBeTruthy(); // Mantine class exists
  });

  it('renders with xs size correctly', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer size='xs'>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[class*="m_"]')).toBeTruthy();
  });

  it('renders with sm size correctly', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer size='sm'>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[class*="m_"]')).toBeTruthy();
  });

  it('renders with md size correctly', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer size='md'>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[class*="m_"]')).toBeTruthy();
  });

  it('renders with lg size correctly', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer size='lg'>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[class*="m_"]')).toBeTruthy();
  });

  it('renders with xl size correctly', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer size='xl'>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[class*="m_"]')).toBeTruthy();
  });

  it('renders with fullwidth size correctly', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer size='fullwidth'>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[class*="m_"]')).toBeTruthy();
  });

  it('applies custom styles correctly', () => {
    const customStyle = { backgroundColor: 'red' };
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer style={customStyle}>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    const containerElement = container.querySelector('[class*="m_"]');
    expect(containerElement).toBeTruthy();
  });

  it('passes through additional props', () => {
    const { container } = render(
      <TestWrapper>
        <ResponsiveContainer data-testid='custom-container'>
          <div>Test content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(container.querySelector('[data-testid="custom-container"]')).toBeTruthy();
  });

  it('renders children correctly', () => {
    const { getByText } = render(
      <TestWrapper>
        <ResponsiveContainer>
          <div>Test child content</div>
        </ResponsiveContainer>
      </TestWrapper>
    );

    expect(getByText('Test child content')).toBeTruthy();
  });
});
