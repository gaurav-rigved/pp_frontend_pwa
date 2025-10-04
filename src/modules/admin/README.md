# Admin Module Theme System

This document describes the theme system and constants used throughout the admin module.

## Theme Constants

The admin theme is defined in `/src/modules/admin/constants/theme.ts` and includes:

### Color Palette

- **Primary Colors**
  - Header: `#142263`
  - Button: `#2F52EB`
  - Icon: `#3B82F6` (blue-500)

- **Text Colors**
  - Primary: `#353740`
  - Secondary: `#6B7280`
  - Button: `#FFFFFF`

- **Background Colors**
  - Page: `#F9FAFF`
  - Secondary: `#ECF5FF`
  - White: `#FFFFFF`

- **Status Colors**
  - Green: `#EDF8EB`
  - Orange: `#FFEFE6`
  - Success: `#10B981`
  - Warning: `#F59E0B`
  - Error: `#EF4444`
  - Info: `#3B82F6`

- **Table Colors**
  - Header/Column: `#F3F6F9`
  - Text: `#353740`

### Typography

The theme uses **Plus Jakarta Sans** as the primary font family with the following configuration:

- **Font Family**: Plus Jakarta Sans (with fallbacks to Inter, system-ui, sans-serif)
- **Font Weights**: 200-800 (ExtraLight to ExtraBold)
- **Font Sizes**: 12px to 48px (xs to 5xl)
- **Line Heights**: 1.25 to 2 (tight to loose)

### Usage Examples

#### Importing Theme Constants

```typescript
import { colors, typography, spacing } from '../constants/theme';
// or
import { adminTheme } from '../constants/theme';
```

#### Using Colors

```typescript
// Primary colors
const headerStyle = {
  backgroundColor: colors.primary.header, // #142263
  color: colors.text.white, // #FFFFFF
};

// Button styles
const buttonStyle = {
  backgroundColor: colors.primary.button, // #2F52EB
  color: colors.text.button, // #FFFFFF
};

// Status indicators
const successStyle = {
  backgroundColor: colors.status.green, // #EDF8EB
  color: colors.status.success, // #10B981
};
```

#### Using Typography

```typescript
const textStyle = {
  fontFamily: typography.fontFamily.sans.join(', '),
  fontSize: typography.fontSizes.lg, // 18px
  fontWeight: typography.fontWeights.medium, // 500
  lineHeight: typography.lineHeights.normal, // 1.5
};
```

#### Using Component Themes

```typescript
import { components } from '../constants/theme';

const buttonProps = {
  style: components.button.primary,
  // ... other props
};
```

### CSS Classes

The theme includes utility CSS classes for quick styling:

```css
/* Font weights */
.font-extralight {
  font-weight: 200;
}
.font-light {
  font-weight: 300;
}
.font-normal {
  font-weight: 400;
}
.font-medium {
  font-weight: 500;
}
.font-semibold {
  font-weight: 600;
}
.font-bold {
  font-weight: 700;
}
.font-extrabold {
  font-weight: 800;
}

/* Font sizes */
.text-xs {
  font-size: 0.75rem;
} /* 12px */
.text-sm {
  font-size: 0.875rem;
} /* 14px */
.text-base {
  font-size: 1rem;
} /* 16px */
.text-lg {
  font-size: 1.125rem;
} /* 18px */
.text-xl {
  font-size: 1.25rem;
} /* 20px */
.text-2xl {
  font-size: 1.5rem;
} /* 24px */
.text-3xl {
  font-size: 1.875rem;
} /* 30px */
.text-4xl {
  font-size: 2.25rem;
} /* 36px */
.text-5xl {
  font-size: 3rem;
} /* 48px */
```

### Setting Up Fonts

To use the Plus Jakarta Sans font in your admin components:

1. Import the font CSS in your main admin layout or App component:

   ```typescript
   import '../styles/fonts.css';
   ```

2. Apply the admin theme class to your root admin component:
   ```jsx
   <div className='admin-theme'>{/* Your admin components */}</div>
   ```

### File Structure

```
src/modules/admin/
├── constants/
│   ├── theme.ts          # Main theme constants
│   └── index.ts          # Constants exports
├── styles/
│   ├── fonts.css         # Plus Jakarta Sans font faces
│   └── index.ts          # Styles exports
└── README.md             # This documentation
```

### Best Practices

1. **Consistency**: Always use theme constants instead of hardcoded values
2. **Semantic Colors**: Use semantic color names (primary, success, error) rather than specific hex values
3. **Typography**: Leverage the defined font weights and sizes for consistent text styling
4. **Components**: Use the predefined component themes when possible
5. **Responsive**: Utilize the breakpoint constants for responsive design

### Extending the Theme

To add new colors or modify existing ones:

1. Update the `colors` object in `theme.ts`
2. Add corresponding component styles if needed
3. Update this documentation
4. Consider creating utility functions for complex color variations

### Migration Guide

When migrating existing admin components to use the new theme:

1. Replace hardcoded colors with theme constants
2. Update font families to use Plus Jakarta Sans
3. Standardize spacing using the spacing scale
4. Apply consistent border radius values
5. Use semantic color names for better maintainability
