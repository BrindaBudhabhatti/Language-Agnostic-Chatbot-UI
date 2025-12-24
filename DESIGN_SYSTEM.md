# Smart Education Platform - Design System & Developer Handoff

## Design System Overview

This design system for the Government of Rajasthan Smart Education Platform provides a comprehensive set of design tokens, components, and guidelines for building consistent, accessible educational interfaces.

## Color Tokens

### Primary Colors
```css
--primary: #1F3E8A; /* Deep indigo - Government authority */
--primary-foreground: #ffffff;
```

### Accent Colors
```css
--accent: #F97316; /* Warm saffron/orange - Energy and warmth */
--accent-foreground: #ffffff;
```

### Semantic Colors
```css
--success: #16A34A;
--success-foreground: #ffffff;
--warning: #F59E0B;
--warning-foreground: #ffffff;
--destructive: #DC2626;
--destructive-foreground: #ffffff;
```

### Neutral Colors
```css
--background: #ffffff;
--foreground: oklch(0.145 0 0);
--muted: #F8FAFC;
--muted-foreground: #64748B;
--border: #E2E8F0;
```

### Sidebar Colors
```css
--sidebar: #F8FAFC;
--sidebar-foreground: #334155;
--sidebar-primary: #1F3E8A;
--sidebar-primary-foreground: #ffffff;
--sidebar-accent: #F1F5F9;
--sidebar-accent-foreground: #475569;
--sidebar-border: #E2E8F0;
```

## Tailwind Configuration

### Recommended Tailwind Config Extension
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1F3E8A',
          foreground: '#ffffff'
        },
        accent: {
          DEFAULT: '#F97316',
          foreground: '#ffffff'
        },
        success: {
          DEFAULT: '#16A34A',
          foreground: '#ffffff'
        },
        warning: {
          DEFAULT: '#F59E0B',
          foreground: '#ffffff'
        },
        destructive: {
          DEFAULT: '#DC2626',
          foreground: '#ffffff'
        },
        sidebar: {
          DEFAULT: '#F8FAFC',
          foreground: '#334155',
          primary: '#1F3E8A',
          'primary-foreground': '#ffffff',
          accent: '#F1F5F9',
          'accent-foreground': '#475569',
          border: '#E2E8F0'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        lg: '0.5rem',
        md: 'calc(0.5rem - 2px)',
        sm: 'calc(0.5rem - 4px)'
      }
    }
  }
}
```

## Typography System

### Font Family
- **Primary**: Inter (UI text, clean and modern)
- **System Fallback**: system-ui, sans-serif

### Font Weights
- **Normal**: 400 (body text, inputs)
- **Medium**: 500 (labels, buttons, headings)

### Typography Scale
```css
h1: font-size: 2xl, font-weight: medium, line-height: 1.5
h2: font-size: xl, font-weight: medium, line-height: 1.5
h3: font-size: lg, font-weight: medium, line-height: 1.5
h4: font-size: base, font-weight: medium, line-height: 1.5
p: font-size: base, font-weight: normal, line-height: 1.5
label: font-size: base, font-weight: medium, line-height: 1.5
button: font-size: base, font-weight: medium, line-height: 1.5
input: font-size: base, font-weight: normal, line-height: 1.5
```

## Spacing System

### Standard Spacing Scale
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **2xl**: 3rem (48px)

### Component Spacing
- **Card padding**: 1.5rem (24px)
- **Button padding**: 0.5rem 1rem (8px 16px)
- **Input padding**: 0.5rem 0.75rem (8px 12px)
- **Table padding**: 0.75rem (12px)

## Border Radius System

```css
--radius: 0.5rem; /* Base radius */
--radius-sm: calc(var(--radius) - 4px);
--radius-md: calc(var(--radius) - 2px);
--radius-lg: var(--radius);
--radius-xl: calc(var(--radius) + 4px);
```

## Component Library

### Navigation Components
- **cmp/Sidebar/Main** → `src/components/MainSidebar.jsx`
- **cmp/Topbar/Default** → `src/components/Topbar.jsx`

### Dashboard Components
- **cmp/Card/KPI** → `src/components/KpiCard.jsx`
- **cmp/Dashboard/Parent** → `src/components/ParentDashboard.jsx`

### Admin Components
- **cmp/Admin/Student** → `src/components/StudentAdmin.jsx`
- **cmp/Admin/Professor** → `src/components/ProfessorAdmin.jsx`

### Chat Components
- **cmp/Chat/Widget** → `src/components/ChatWidget.jsx`
- **cmp/Chat/Bubble** → Used within ChatWidget component

### UI Components (Shadcn/ui)
All UI components follow the pattern: `cmp/UI/ComponentName` → `src/components/ui/component-name.jsx`

## Accessibility Guidelines

### Color Contrast
- All color combinations meet WCAG AA+ standards
- Text contrast ratios: minimum 4.5:1 for normal text, 3:1 for large text
- Interactive elements have clear focus states

### Focus Management
- All interactive elements have visible focus indicators
- Focus ring color: `--ring: #1F3E8A`
- Focus outline: `outline-ring/50`

### Form Accessibility
- All form fields have associated labels
- Error states are clearly indicated with color and text
- Required fields are marked appropriately

### ARIA Support
- Components include appropriate ARIA attributes
- Screen reader friendly labels and descriptions
- Semantic HTML structure maintained

## Responsive Design

### Breakpoints
```css
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1440px
```

### Desktop-First Approach (1440×1024)
- Primary design optimized for desktop workflows
- Mobile responsive adaptations (375×812) available
- Collapsible sidebar for smaller screens

## Icon System

### Icon Library
- **Primary**: Lucide React icons
- **Style**: 16px (h-4 w-4) for inline, 20px (h-5 w-5) for emphasis
- **Color**: Inherits text color or uses semantic colors

### Common Icons
- Navigation: Home, Users, GraduationCap, MessageSquare, Settings
- Actions: Plus, Edit, Trash2, Search, Filter
- Status: Check, X, AlertTriangle, Info
- UI: ChevronLeft, ChevronRight, ChevronDown, ChevronUp

## Component States

### Button States
- **Default**: Primary color with hover effects
- **Hover**: Slightly darker background
- **Active**: Pressed state with darker background
- **Disabled**: Reduced opacity, no interactions
- **Focus**: Ring outline for keyboard navigation

### Input States
- **Default**: Light background with border
- **Focus**: Border color changes to primary
- **Error**: Red border with error message
- **Disabled**: Reduced opacity, read-only appearance

### Card States
- **Default**: White background with subtle border
- **Hover**: Subtle shadow elevation (when interactive)
- **Selected**: Primary border or background tint

## Language Support

### Multi-language Features
- **English**: Primary language for interface
- **Hindi**: Secondary language support
- **Local Languages**: Extensible for regional languages

### Text Direction
- LTR (Left-to-Right) for English and Hindi
- RTL support can be added for Arabic/Urdu if needed

## Performance Guidelines

### Image Optimization
- Use WebP format where supported
- Implement lazy loading for images
- Provide appropriate alt text

### Bundle Size
- Tree-shake unused components
- Use dynamic imports for large components
- Optimize icon usage

## Developer Handoff Notes

### Export Instructions
For React export: use Locofy/Anima/Terraform plugin to export Tailwind-ready components; ensure component names follow cmp/ prefix.

### File Structure
```
src/
├── components/
│   ├── ui/           # Shadcn components
│   ├── MainSidebar.jsx
│   ├── Topbar.jsx
│   ├── KpiCard.jsx
│   ├── ParentDashboard.jsx
│   ├── StudentAdmin.jsx
│   ├── ProfessorAdmin.jsx
│   └── ChatWidget.jsx
├── styles/
│   └── globals.css   # Design tokens and base styles
└── App.jsx          # Main application component
```

### Component Naming Rules
- Use PascalCase for component files
- Follow cmp/Category/Name pattern in design tools
- Maintain consistency between design names and code files

### State Management
- Use React hooks for local state
- Consider Context API for global state
- Implement proper loading and error states

### API Integration
- Mock data provided for development
- Replace with actual API endpoints
- Implement proper error handling

## Testing Guidelines

### Accessibility Testing
- Use screen readers to test navigation
- Test keyboard-only navigation
- Verify color contrast ratios
- Check focus management

### Responsive Testing
- Test on various screen sizes
- Verify touch targets on mobile
- Check horizontal scrolling issues

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Consider graceful degradation for older browsers

---

*Design System Version: 1.0.0*  
*Last Updated: January 2024*  
*For questions contact: design-system@rajasthan.gov.in*