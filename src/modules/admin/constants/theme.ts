/**
 * Admin Theme Constants
 * Contains color palette, typography, and design system constants for the admin module
 */

// Color Palette
export const colors = {
  // Primary Colors
  primary: {
    header: '#142263',
    icon: '#3B82F6', // blue-500
    button: '#2F52EB',
  },

  // Text Colors
  text: {
    primary: '#353740',
    secondary: '#6B7280',
    button: '#FFFFFF',
    white: '#FFFFFF',
  },

  // Background Colors
  background: {
    page: '#F9FAFF',
    secondary: '#ECF5FF',
    white: '#FFFFFF',
  },

  // Status Colors
  status: {
    green: '#EDF8EB',
    orange: '#FFEFE6',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
  },

  // Table Colors
  table: {
    header: '#F3F6F9',
    column: '#F3F6F9',
    text: '#353740',
    border: '#E5E7EB',
    rowHover: '#F9FAFB',
  },

  // Border Colors
  border: {
    default: '#E5E7EB',
    light: '#F3F4F6',
    dark: '#D1D5DB',
  },

  // Shadow Colors
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  },
} as const;

// Typography Configuration
export const typography = {
  fontFamily: {
    sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
  },

  fontWeights: {
    extralight: '200',
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },

  fontSizes: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem', // 48px
  },

  lineHeights: {
    tight: '1.25',
    snug: '1.375',
    normal: '1.5',
    relaxed: '1.625',
    loose: '2',
  },

  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
} as const;

// Spacing System
export const spacing = {
  0: '0',
  1: '0.25rem', // 4px
  2: '0.5rem', // 8px
  3: '0.75rem', // 12px
  4: '1rem', // 16px
  5: '1.25rem', // 20px
  6: '1.5rem', // 24px
  8: '2rem', // 32px
  10: '2.5rem', // 40px
  12: '3rem', // 48px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
  32: '8rem', // 128px
} as const;

// Border Radius
export const borderRadius = {
  none: '0',
  sm: '0.125rem', // 2px
  base: '0.25rem', // 4px
  md: '0.375rem', // 6px
  lg: '0.5rem', // 8px
  xl: '0.75rem', // 12px
  '2xl': '1rem', // 16px
  '3xl': '1.5rem', // 24px
  full: '9999px',
} as const;

// Z-Index Scale
export const zIndex = {
  hide: -1,
  auto: 'auto',
  base: 0,
  docked: 10,
  dropdown: 1000,
  sticky: 1100,
  banner: 1200,
  overlay: 1300,
  modal: 1400,
  popover: 1500,
  skipLink: 1600,
  toast: 1700,
  tooltip: 1800,
} as const;

// Breakpoints
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// Component Specific Themes
export const components = {
  button: {
    primary: {
      backgroundColor: colors.primary.button,
      color: colors.text.button,
      borderRadius: borderRadius.md,
      padding: `${spacing[2]} ${spacing[4]}`,
      fontWeight: typography.fontWeights.medium,
      fontSize: typography.fontSizes.sm,
      '&:hover': {
        backgroundColor: '#1E40AF', // darker shade
      },
      '&:disabled': {
        backgroundColor: colors.border.default,
        color: colors.text.secondary,
      },
    },
    secondary: {
      backgroundColor: colors.background.white,
      color: colors.text.primary,
      border: `1px solid ${colors.border.default}`,
      borderRadius: borderRadius.md,
      padding: `${spacing[2]} ${spacing[4]}`,
      fontWeight: typography.fontWeights.medium,
      fontSize: typography.fontSizes.sm,
    },
  },

  card: {
    backgroundColor: colors.background.white,
    borderRadius: borderRadius.lg,
    padding: spacing[6],
    boxShadow: colors.shadow.md,
    border: `1px solid ${colors.border.light}`,
  },

  input: {
    backgroundColor: colors.background.white,
    border: `1px solid ${colors.border.default}`,
    borderRadius: borderRadius.md,
    padding: `${spacing[3]} ${spacing[4]}`,
    fontSize: typography.fontSizes.sm,
    color: colors.text.primary,
    '&:focus': {
      borderColor: colors.primary.icon,
      outline: 'none',
      boxShadow: `0 0 0 3px ${colors.background.secondary}`,
    },
    '&:disabled': {
      backgroundColor: colors.table.header,
      color: colors.text.secondary,
    },
  },

  table: {
    backgroundColor: colors.background.white,
    border: `1px solid ${colors.border.default}`,
    borderRadius: borderRadius.lg,
    '& th': {
      backgroundColor: colors.table.header,
      color: colors.table.text,
      fontWeight: typography.fontWeights.semibold,
      fontSize: typography.fontSizes.sm,
      padding: `${spacing[4]} ${spacing[6]}`,
    },
    '& td': {
      color: colors.text.primary,
      fontSize: typography.fontSizes.sm,
      padding: `${spacing[4]} ${spacing[6]}`,
      borderBottom: `1px solid ${colors.border.light}`,
    },
    '& tbody tr:hover': {
      backgroundColor: colors.table.rowHover,
    },
  },
} as const;

// Layout Constants
export const layout = {
  sidebar: {
    width: '280px',
    collapsedWidth: '64px',
    backgroundColor: colors.background.white,
    borderRight: `1px solid ${colors.border.default}`,
  },

  header: {
    height: '64px',
    backgroundColor: colors.primary.header,
    color: colors.text.white,
    padding: `0 ${spacing[6]}`,
  },

  content: {
    backgroundColor: colors.background.page,
    minHeight: 'calc(100vh - 64px)',
    padding: spacing[6],
  },
} as const;

// Animation Constants
export const animations = {
  duration: {
    fast: '150ms',
    normal: '200ms',
    slow: '300ms',
  },

  easing: {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  },
} as const;

// Export default theme object
export const adminTheme = {
  colors,
  typography,
  spacing,
  borderRadius,
  zIndex,
  breakpoints,
  components,
  layout,
  animations,
} as const;

export default adminTheme;
