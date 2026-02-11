# Creating Custom Themes

Learn how to create your own color themes for Synthpunk UI.

## Overview

Themes in Synthpunk UI are defined as JSON files that map to CSS custom properties. This allows for runtime theme switching without rebuilding CSS.

---

## Theme Structure

A theme JSON file has this structure:

```json
{
    "name": "Theme Name",
    "version": "1.0.0",
    "author": "Your Name",
    "description": "Brief description of the theme",
    
    "colors": {
        "core": { ... },
        "accent": { ... },
        "neutral": { ... },
        "semantic": { ... }
    },
    
    "typography": {
        "fontMono": "...",
        "fontSans": "..."
    },
    
    "effects": {
        "glowIntensity": "...",
        "borderRadius": "...",
        "animationSpeed": "..."
    }
}
```

---

## Color Palette

### Core Colors

Required base colors:

```json
"core": {
    "black": "#000000",  // Primary background
    "white": "#ffffff"   // Highest contrast text
}
```

### Accent Colors

Primary and secondary accent colors with variants:

```json
"accent": {
    "primary": "#00ffcc",                    // Main accent color
    "primaryDim": "#00b894",                 // Hover/dimmed state
    "primaryGlow": "rgba(0, 255, 204, 0.4)", // Glow effect
    
    "secondary": "#ff00ff",                   // Secondary accent
    "secondaryDim": "#cc00cc",               // Hover/dimmed state
    "secondaryGlow": "rgba(255, 0, 255, 0.4)" // Glow effect
}
```

**Tips:**
- `primary` is used for links, primary buttons, focus states
- `primaryDim` should be ~20-30% darker/desaturated
- `primaryGlow` uses rgba with ~0.3-0.5 alpha for subtle glows
- `secondary` is for highlights, secondary actions, gradients

### Neutral Palette

9-step gray scale from darkest to lightest:

```json
"neutral": {
    "900": "#0a0a0a",  // Darkest (secondary background)
    "800": "#141414",  // Cards, elevated surfaces
    "700": "#1f1f1f",  // Interactive backgrounds (hover)
    "600": "#2a2a2a",  // Borders, dividers
    "500": "#3d3d3d",  // Disabled elements
    "400": "#525252",  // Muted text
    "300": "#737373",  // Secondary text
    "200": "#a3a3a3",  // Placeholder text
    "100": "#d4d4d4"   // Primary text
}
```

**Tips:**
- Maintain consistent contrast ratios between steps
- Test readability: gray-100 text on gray-900 background should meet WCAG AA
- Use a color scale generator for consistent steps

### Semantic Colors

Status and feedback colors:

```json
"semantic": {
    "success": "#00ff88",      // Positive actions, confirmations
    "successDim": "#00cc6a",   // Hover state
    
    "warning": "#ffaa00",      // Caution states
    "warningDim": "#cc8800",   // Hover state
    
    "error": "#ff3366",        // Errors, destructive actions
    "errorDim": "#cc2952",     // Hover state
    
    "info": "#00aaff",         // Informational states
    "infoDim": "#0088cc"       // Hover state
}
```

**Tips:**
- `success`: Green tones work best
- `warning`: Orange/yellow for attention without alarm
- `error`: Red/pink for critical states
- `info`: Blue for neutral information
- Each needs a `*Dim` variant for hover states

---

## Typography

Define font families:

```json
"typography": {
    "fontMono": "'JetBrains Mono', 'Fira Code', monospace",
    "fontSans": "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
}
```

**Recommendations:**
- **Monospace fonts**: JetBrains Mono, Fira Code, SF Mono, Cascadia Code
- **Sans fonts**: System font stacks for best performance
- Always provide fallback fonts

---

## Effects (Optional)

Metadata about theme characteristics:

```json
"effects": {
    "glowIntensity": "medium",     // low, medium, high
    "borderRadius": "md",           // sm, md, lg
    "animationSpeed": "normal"      // slow, normal, fast
}
```

These are currently informational but could be used for future automated adjustments.

---

## Example Themes

### Neon Purple Theme

```json
{
    "name": "Neon Purple",
    "version": "1.0.0",
    "description": "Purple and pink neon theme",
    
    "colors": {
        "core": {
            "black": "#0a0514",
            "white": "#ffffff"
        },
        "accent": {
            "primary": "#b794f4",
            "primaryDim": "#9270c4",
            "primaryGlow": "rgba(183, 148, 244, 0.4)",
            "secondary": "#ff6bcb",
            "secondaryDim": "#e056b4",
            "secondaryGlow": "rgba(255, 107, 203, 0.4)"
        },
        "neutral": {
            "900": "#140a1f",
            "800": "#1f142d",
            "700": "#2a1f3a",
            "600": "#382d47",
            "500": "#4d4158",
            "400": "#6b5f78",
            "300": "#9189a1",
            "200": "#b8b3c2",
            "100": "#e0dde5"
        },
        "semantic": {
            "success": "#68d391",
            "successDim": "#48bb78",
            "warning": "#f6ad55",
            "warningDim": "#ed8936",
            "error": "#fc8181",
            "errorDim": "#f56565",
            "info": "#63b3ed",
            "infoDim": "#4299e1"
        }
    },
    "typography": {
        "fontMono": "'Fira Code', 'JetBrains Mono', monospace",
        "fontSans": "system-ui, sans-serif"
    }
}
```

### Ocean Blue Theme

```json
{
    "name": "Ocean Blue",
    "version": "1.0.0",
    "description": "Deep blue with cyan accents",
    
    "colors": {
        "core": {
            "black": "#0a1628",
            "white": "#ffffff"
        },
        "accent": {
            "primary": "#00d4ff",
            "primaryDim": "#00a8cc",
            "primaryGlow": "rgba(0, 212, 255, 0.4)",
            "secondary": "#00ffaa",
            "secondaryDim": "#00cc88",
            "secondaryGlow": "rgba(0, 255, 170, 0.3)"
        },
        "neutral": {
            "900": "#0f1e33",
            "800": "#162844",
            "700": "#1d3557",
            "600": "#2a4a6b",
            "500": "#3e5f7f",
            "400": "#5c7a99",
            "300": "#8199b3",
            "200": "#a8bccc",
            "100": "#d4dfe8"
        },
        "semantic": {
            "success": "#10b981",
            "successDim": "#059669",
            "warning": "#f59e0b",
            "warningDim": "#d97706",
            "error": "#ef4444",
            "errorDim": "#dc2626",
            "info": "#3b82f6",
            "infoDim": "#2563eb"
        }
    }
}
```

---

## Testing Your Theme

### 1. Create the JSON file

Save your theme as `themes/your-theme-name.json`

### 2. Add to theme selector

Update `index.html`:

```html
<select id="theme-selector">
    <option value="synthpunk">Synthpunk</option>
    <option value="minimal-dark">Minimal Dark</option>
    <option value="your-theme-name">Your Theme Name</option>
</select>
```

### 3. Test in browser

Open the style guide and select your theme from the dropdown.

### 4. Check contrast

Use browser DevTools or tools like:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Coolors Contrast Checker](https://coolors.co/contrast-checker)

**Minimum requirements:**
- Normal text (gray-100 on gray-900): 4.5:1 ratio
- Large text: 3:1 ratio
- Interactive elements: clearly distinguishable

### 5. Test all components

Go through each section of the style guide:
- ✅ Colors look good together
- ✅ Text is readable
- ✅ Buttons have enough contrast
- ✅ Hover states are visible
- ✅ Focus states are clear
- ✅ Semantic colors make sense

---

## Best Practices

### Color Selection

1. **Start with accents** - Choose your primary and secondary colors first
2. **Build neutrals** - Create a gray scale that complements your accents
3. **Keep it subtle** - Neon effects work best with pure black backgrounds
4. **Test accessibility** - Use contrast checkers throughout

### Naming

- Use descriptive names: `midnight-blue`, `cyber-pink`, `neon-green`
- Avoid version numbers in theme names
- Keep names short and memorable

### Consistency

- All themes should define the same color keys
- Maintain similar contrast levels to Synthpunk
- Keep glow intensity consistent with theme mood

### Documentation

Add a comment block at the top of your JSON:

```json
{
    "name": "My Theme",
    "description": "Inspired by retrofuturism and 80s aesthetics",
    "palette": "Teal primary, hot pink secondary, warm grays",
    "bestFor": "Creative portfolios, music apps, gaming interfaces"
}
```

---

## Sharing Your Theme

Want to share your theme with others?

1. **Create a pull request** with your theme JSON file
2. **Include screenshots** showing the theme on various components
3. **Document inspiration** and use cases
4. **Test thoroughly** on all components

---

## Tools & Resources

### Color Generators

- [Coolors.co](https://coolors.co/) - Generate color palettes
- [Paletton](https://paletton.com/) - Color scheme designer
- [Adobe Color](https://color.adobe.com/) - Professional color tools

### Contrast Checkers

- [WebAIM](https://webaim.org/resources/contrastchecker/)
- [Colorable](https://colorable.jxnblk.com/)

### Inspiration

- [Cyberpunk 2077 UI](https://dribbble.com/tags/cyberpunk)
- [Blade Runner aesthetics](https://www.pinterest.com/search/pins/?q=blade%20runner%20ui)
- [Synthwave color palettes](https://www.color-hex.com/color-palette/45619)

---

Happy theming! 🎨⚡
