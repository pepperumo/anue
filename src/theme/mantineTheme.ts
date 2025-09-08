import { createTheme, MantineColorsTuple } from '@mantine/core';

// Define custom colors based on existing CSS variables
const azure: MantineColorsTuple = [
  '#f0f8ff', // azure-5
  '#d6ebff', // azure-10
  '#bae6fd', // azure-25 (matches --color-azure-86)
  '#7dd3fc', // azure-35
  '#38bdf8', // azure-45
  '#0ea5e9', // azure-55
  '#0284c7', // azure-65
  '#0369a1', // azure-75
  '#1d3461', // azure-85 (matches --color-azure-25)
  '#0f172a', // azure-95
];

const grey: MantineColorsTuple = [
  '#ffffff', // white-solid (matches --color-white-solid)
  '#fafafa', // grey-5
  '#f5f5f5', // grey-10 (matches --color-grey-96)
  '#e5e5e5', // grey-15
  '#d4d4d4', // grey-25
  '#a3a3a3', // grey-35
  '#737373', // grey-45
  '#525252', // grey-55
  '#404040', // grey-65
  '#171717', // grey-75
];

/**
 * Mantine Theme Configuration
 *
 * Integrates Mantine with the existing design system while preserving
 * all current CSS variables and styling patterns.
 *
 * Features:
 * - Uses existing color palette (azure-25, grey-96, white-solid)
 * - Matches existing font families (Roboto Flex, Open Sans)
 * - Preserves existing spacing and border radius values
 * - Mobile-first responsive breakpoints
 * - WCAG 2.1 AA compliant color contrasts
 */
export const mantineTheme = createTheme({
  /** Color scheme */
  primaryColor: 'azure',
  colors: {
    azure,
    grey,
  },

  /** Typography - matches existing font stack */
  fontFamily:
    'var(--font-family-open-sans, "Open Sans", -apple-system, Roboto, Helvetica, sans-serif)',
  fontFamilyMonospace: 'Monaco, Courier, monospace',

  headings: {
    fontFamily:
      'var(--font-family-roboto, "Roboto Flex", -apple-system, Roboto, Helvetica, sans-serif)',
    sizes: {
      h1: { fontSize: 'var(--font-size-48, 48px)', lineHeight: 'var(--line-height-60, 60px)' },
      h2: { fontSize: 'var(--font-size-32, 32px)', lineHeight: 'var(--line-height-40, 40px)' },
      h3: { fontSize: 'var(--font-size-24, 24px)', lineHeight: 'var(--line-height-28, 28px)' },
      h4: { fontSize: 'var(--font-size-20, 20px)', lineHeight: 'var(--line-height-24, 24px)' },
      h5: { fontSize: 'var(--font-size-18, 18px)', lineHeight: 'var(--line-height-24, 24px)' },
      h6: { fontSize: 'var(--font-size-16, 16px)', lineHeight: 'var(--line-height-20, 20px)' },
    },
  },

  /** Font sizes - matches existing CSS variables */
  fontSizes: {
    xs: 'var(--font-size-12, 12px)',
    sm: 'var(--font-size-14, 14px)',
    md: 'var(--font-size-16, 16px)',
    lg: 'var(--font-size-18, 18px)',
    xl: 'var(--font-size-20, 20px)',
  },

  /** Spacing - matches existing CSS variables */
  spacing: {
    xs: 'var(--item-spacing-xs, 8px)',
    sm: 'var(--item-spacing-s, 16px)',
    md: 'var(--item-spacing-m, 28px)',
    lg: 'var(--item-spacing-l, 32px)',
    xl: 'var(--item-spacing-xl, 60px)',
  },

  /** Border radius - matches existing CSS variables */
  radius: {
    xs: '4px',
    sm: 'var(--border-radius-sm, 9999px)',
    md: 'var(--border-radius-md, 16px)',
    lg: 'var(--border-radius-lg, 25px)',
    xl: '32px',
  },

  /** Breakpoints - follows existing responsive design */
  breakpoints: {
    xs: '36em', // 576px
    sm: '48em', // 768px (matches existing tablet breakpoint)
    md: '62em', // 992px
    lg: '75em', // 1200px
    xl: '88em', // 1408px (matches existing desktop breakpoint)
  },

  /** Component-specific overrides */
  components: {
    Button: {
      styles: {
        root: {
          borderRadius: 'var(--border-radius-sm, 9999px)',
          minHeight: '44px', // WCAG touch target requirement
          fontWeight: 'var(--font-weight-700, 700)',
          fontSize: 'var(--font-size-14, 14px)',
          lineHeight: 'var(--line-height-20, 20px)',
          boxShadow:
            '0 6px 11px 0 rgba(29, 52, 97, 0.60), 0 8px 6px 1px rgba(255, 255, 255, 0.30) inset, 0 -6px 3px 1px rgba(0, 0, 0, 0.19) inset',
          transition: 'all 0.2s ease',

          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow:
              '0 8px 15px 0 rgba(29, 52, 97, 0.70), 0 10px 8px 1px rgba(255, 255, 255, 0.30) inset, 0 -8px 5px 1px rgba(0, 0, 0, 0.19) inset',
          },
        },
      },
    },

    Container: {
      styles: {
        root: {
          '@media (max-width: 1440px)': {
            paddingLeft: '60px',
            paddingRight: '60px',
          },
          '@media (max-width: 1024px)': {
            paddingLeft: 'var(--item-spacing-l, 32px)',
            paddingRight: 'var(--item-spacing-l, 32px)',
          },
        },
      },
    },

    Paper: {
      styles: {
        root: {
          backgroundColor: 'var(--color-white-solid, #FFF)',
          borderRadius: 'var(--border-radius-md, 16px)',
          boxShadow: '10px 10px 20px 0 rgba(0, 0, 0, 0.10)',
        },
      },
    },
  },
});

export default mantineTheme;
