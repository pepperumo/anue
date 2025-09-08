import { mantineTheme } from '../../theme/mantineTheme';
import { describe, it, expect } from '@jest/globals';

describe('mantineTheme', () => {
  it('exports a valid Mantine theme object', () => {
    expect(mantineTheme).toBeDefined();
    expect(typeof mantineTheme).toBe('object');
  });

  describe('Color System', () => {
    it('defines primary colors matching existing design system', () => {
      expect(mantineTheme.primaryColor).toBe('azure');
      expect(mantineTheme.colors?.azure).toBeDefined();
    });

    it('includes custom azure color palette', () => {
      const azureColors = mantineTheme.colors?.azure;
      expect(azureColors).toHaveLength(10);
      expect(azureColors?.[5]).toBe('#0ea5e9'); // Primary azure color
    });

    it('includes grey color palette', () => {
      const greyColors = mantineTheme.colors?.grey;
      expect(greyColors).toBeDefined();
      expect(greyColors).toHaveLength(10);
    });
  });

  describe('Typography', () => {
    it('uses existing font families with CSS variables', () => {
      expect(mantineTheme.fontFamily).toContain('var(--font-family-open-sans');
      expect(mantineTheme.headings?.fontFamily).toContain('var(--font-family-roboto');
    });

    it('defines font sizes using CSS variables', () => {
      const fontSizes = mantineTheme.fontSizes;
      expect(fontSizes?.xs).toBe('var(--font-size-12, 12px)');
      expect(fontSizes?.sm).toBe('var(--font-size-14, 14px)');
      expect(fontSizes?.md).toBe('var(--font-size-16, 16px)');
      expect(fontSizes?.lg).toBe('var(--font-size-18, 18px)');
    });

    it('sets proper heading sizes with CSS variables', () => {
      const headingSizes = mantineTheme.headings?.sizes;
      expect(headingSizes?.h1?.fontSize).toBe('var(--font-size-48, 48px)');
      expect(headingSizes?.h2?.fontSize).toBe('var(--font-size-32, 32px)');
      expect(headingSizes?.h3?.fontSize).toBe('var(--font-size-24, 24px)');
    });
  });

  describe('Spacing and Radius', () => {
    it('defines spacing using CSS variables', () => {
      const spacing = mantineTheme.spacing;
      expect(spacing?.xs).toBe('var(--item-spacing-xs, 8px)');
      expect(spacing?.sm).toBe('var(--item-spacing-s, 16px)');
      expect(spacing?.md).toBe('var(--item-spacing-m, 28px)');
      expect(spacing?.lg).toBe('var(--item-spacing-l, 32px)');
    });

    it('sets border radius with CSS variables', () => {
      const radius = mantineTheme.radius;
      expect(radius?.xs).toBe('4px');
      expect(radius?.sm).toBe('var(--border-radius-sm, 9999px)');
      expect(radius?.md).toBe('var(--border-radius-md, 16px)');
      expect(radius?.lg).toBe('var(--border-radius-lg, 25px)');
    });
  });

  describe('Component Overrides', () => {
    it('configures Button component styles', () => {
      const buttonComponent = mantineTheme.components?.Button;
      expect(buttonComponent?.styles).toBeDefined();
      expect(buttonComponent?.styles?.root).toBeDefined();
    });

    it('configures Container component styles', () => {
      const containerComponent = mantineTheme.components?.Container;
      expect(containerComponent?.styles).toBeDefined();
      expect(containerComponent?.styles?.root).toBeDefined();
    });

    it('configures Paper component styles', () => {
      const paperComponent = mantineTheme.components?.Paper;
      expect(paperComponent?.styles).toBeDefined();
      expect(paperComponent?.styles?.root).toBeDefined();
    });
  });

  describe('Responsive Design', () => {
    it('defines breakpoints matching existing system', () => {
      const breakpoints = mantineTheme.breakpoints;
      expect(breakpoints?.sm).toBe('48em'); // 768px
      expect(breakpoints?.md).toBe('62em'); // 992px
      expect(breakpoints?.lg).toBe('75em'); // 1200px
    });
  });

  describe('Theme Structure Validation', () => {
    it('has all required theme properties', () => {
      const requiredProperties = [
        'primaryColor',
        'colors',
        'fontFamily',
        'fontSizes',
        'spacing',
        'radius',
        'breakpoints',
        'components',
      ];

      requiredProperties.forEach(prop => {
        expect(mantineTheme).toHaveProperty(prop);
      });
    });

    it('component overrides follow expected structure', () => {
      const components = mantineTheme.components;
      expect(components?.Button?.styles).toBeDefined();
      expect(components?.Paper?.styles).toBeDefined();
      expect(components?.Container?.styles).toBeDefined();
    });
  });

  describe('Integration with Existing Design System', () => {
    it('uses CSS variables for seamless integration', () => {
      // Verify theme uses CSS variables for font sizes
      const fontSizes = mantineTheme.fontSizes;
      expect(fontSizes?.md).toContain('var(--font-size-16');

      // Verify theme uses CSS variables for spacing
      const spacing = mantineTheme.spacing;
      expect(spacing?.lg).toContain('var(--item-spacing-l');
    });

    it('maintains typography scale consistency', () => {
      // Ensure font sizes work well with existing content
      const fontSizes = mantineTheme.fontSizes;
      expect(fontSizes?.md).toContain('16px'); // Fallback value
      expect(fontSizes?.lg).toContain('18px'); // Slightly larger for emphasis
    });

    it('provides seamless brownfield integration', () => {
      // Verify theme works alongside existing CSS
      expect(mantineTheme.fontFamily).toContain('Open Sans');
      expect(mantineTheme.headings?.fontFamily).toContain('Roboto');
    });
  });
});
