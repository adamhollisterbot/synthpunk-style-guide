# ⚡ Synthpunk UI Style Guide

A cyberpunk-inspired design system featuring pure black backgrounds, neon accent colors, and monospace typography. Built with pure HTML/CSS/vanilla JavaScript for maximum compatibility and zero dependencies.

![Version](https://img.shields.io/badge/version-1.0.0-00ffcc)
![License](https://img.shields.io/badge/license-MIT-00ffcc)

## 🎨 Features

- **Pure CSS** - No framework dependencies, just clean semantic CSS
- **Design Tokens** - Comprehensive CSS custom property system
- **Theme System** - JSON-based themes with runtime switching
- **10+ Components** - Buttons, inputs, cards, badges, progress, toggles, and more
- **Smooth Animations** - Telegram-level polish with 250ms transitions
- **Mobile Responsive** - Works beautifully on all screen sizes
- **Accessibility** - Proper focus states, ARIA labels, keyboard navigation
- **Copy-Paste Ready** - Clean HTML examples for every component

## 🚀 Quick Start

### Option 1: View the Style Guide

Open `index.html` in your browser to explore the complete style guide with live examples.

```bash
# Clone and open
git clone https://github.com/yourusername/synthpunk-style-guide.git
cd synthpunk-style-guide
open index.html
```

### Option 2: Use in Your Project

1. **Copy the CSS files** to your project:

```
your-project/
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── typography.css
│   ├── components.css
│   ├── utilities.css
│   └── animations.css
```

2. **Link them in your HTML**:

```html
<!DOCTYPE html>
<html lang="en" data-theme="synthpunk">
<head>
    <!-- JetBrains Mono Font -->
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Synthpunk UI -->
    <link rel="stylesheet" href="css/variables.css">
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/typography.css">
    <link rel="stylesheet" href="css/components.css">
    <link rel="stylesheet" href="css/utilities.css">
    <link rel="stylesheet" href="css/animations.css">
</head>
<body>
    <!-- Your content here -->
</body>
</html>
```

3. **Start using components**:

```html
<!-- Buttons -->
<button class="btn btn-primary">Click Me</button>
<button class="btn btn-secondary">Secondary</button>

<!-- Cards -->
<div class="card">
    <div class="card-header">
        <h3 class="card-title">Card Title</h3>
    </div>
    <div class="card-body">
        <p>Card content goes here.</p>
    </div>
</div>

<!-- Status Indicator -->
<div class="status-indicator">
    <span class="status-dot status-online is-pulsing"></span>
    <span class="status-label">Connected</span>
</div>
```

## 🎭 Theme System

### Using the Default Theme

The Synthpunk theme is active by default. Just add `data-theme="synthpunk"` to your `<html>` tag.

### Switching Themes

Include the theme switcher JavaScript:

```html
<script src="js/theme-switcher.js"></script>
```

Add a theme selector:

```html
<select id="theme-selector">
    <option value="synthpunk">Synthpunk</option>
    <option value="minimal-dark">Minimal Dark</option>
</select>
```

### Creating Custom Themes

1. **Create a JSON theme file** in `themes/`:

```json
{
    "name": "My Theme",
    "version": "1.0.0",
    "description": "My custom theme",
    "colors": {
        "core": {
            "black": "#000000",
            "white": "#ffffff"
        },
        "accent": {
            "primary": "#00ffcc",
            "primaryDim": "#00b894",
            "primaryGlow": "rgba(0, 255, 204, 0.4)",
            "secondary": "#ff00ff",
            "secondaryDim": "#cc00cc",
            "secondaryGlow": "rgba(255, 0, 255, 0.4)"
        },
        "neutral": {
            "900": "#0a0a0a",
            "800": "#141414",
            ...
        },
        "semantic": {
            "success": "#00ff88",
            "warning": "#ffaa00",
            "error": "#ff3366",
            "info": "#00aaff"
        }
    },
    "typography": {
        "fontMono": "'Your Font', monospace",
        "fontSans": "system-ui, sans-serif"
    }
}
```

2. **Load your theme**:

```javascript
themeSwitcher.loadTheme('my-theme');
```

## 📦 Components

### Buttons

```html
<!-- Variants -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-ghost">Ghost</button>
<button class="btn btn-danger">Danger</button>

<!-- Sizes -->
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary">Default</button>
<button class="btn btn-primary btn-lg">Large</button>

<!-- States -->
<button class="btn btn-primary is-loading">Loading</button>
<button class="btn btn-primary" disabled>Disabled</button>

<!-- Icon Button -->
<button class="btn btn-icon btn-primary">
    <svg class="icon">...</svg>
</button>
```

### Form Inputs

```html
<div class="input-group">
    <label class="input-label" for="username">Username</label>
    <input type="text" class="input" id="username" placeholder="Enter username">
    <span class="input-hint">Must be at least 3 characters</span>
</div>

<!-- States -->
<input type="text" class="input is-error">
<input type="text" class="input is-success">

<!-- Textarea -->
<textarea class="input textarea"></textarea>

<!-- Select -->
<select class="input select">
    <option>Option 1</option>
</select>
```

### Cards

```html
<div class="card">
    <div class="card-header">
        <h3 class="card-title">Title</h3>
        <span class="badge badge-success">Active</span>
    </div>
    <div class="card-body">
        Content goes here
    </div>
    <div class="card-footer">
        <button class="btn btn-primary">Action</button>
    </div>
</div>

<!-- Glow variant -->
<div class="card card-glow">...</div>

<!-- Interactive/clickable -->
<a href="#" class="card card-interactive">...</a>
```

### Badges & Status

```html
<!-- Badges -->
<span class="badge">Default</span>
<span class="badge badge-primary">Primary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-warning">Warning</span>
<span class="badge badge-error">Error</span>

<!-- Status Indicators -->
<div class="status-indicator">
    <span class="status-dot status-online is-pulsing"></span>
    <span class="status-label">Online</span>
</div>
```

### Progress & Loaders

```html
<!-- Progress Bar -->
<div class="progress">
    <div class="progress-bar" style="width: 65%"></div>
</div>

<!-- With glow -->
<div class="progress progress-glow">
    <div class="progress-bar" style="width: 75%"></div>
</div>

<!-- Spinner -->
<div class="spinner"></div>
<div class="spinner spinner-sm"></div>
<div class="spinner spinner-lg"></div>
```

### Toggles & Checkboxes

```html
<!-- Toggle -->
<label class="toggle">
    <input type="checkbox" class="toggle-input">
    <span class="toggle-switch"></span>
    <span class="toggle-label">Enable notifications</span>
</label>

<!-- Checkbox -->
<label class="checkbox">
    <input type="checkbox" class="checkbox-input">
    <span class="checkbox-box"></span>
    <span class="checkbox-label">I agree</span>
</label>
```

### Navigation

```html
<!-- Tabs -->
<nav class="tabs">
    <button class="tab is-active">Tab 1</button>
    <button class="tab">Tab 2</button>
    <button class="tab">Tab 3</button>
</nav>

<!-- Sidebar -->
<nav class="nav-sidebar">
    <a href="#" class="nav-item is-active">
        <svg class="icon">...</svg>
        <span>Dashboard</span>
    </a>
    <a href="#" class="nav-item">
        <svg class="icon">...</svg>
        <span>Settings</span>
    </a>
</nav>
```

## 🎨 Design Tokens

### Colors

```css
/* Accents */
--color-cyan: #00ffcc;
--color-magenta: #ff00ff;
--color-yellow: #ffff00;

/* Semantic */
--color-success: #00ff88;
--color-warning: #ffaa00;
--color-error: #ff3366;
--color-info: #00aaff;

/* Grays */
--color-gray-900 to --color-gray-100

/* Semantic Aliases */
--bg-primary, --bg-secondary, --bg-elevated
--text-primary, --text-secondary, --text-muted
--accent-primary, --accent-secondary
```

### Typography

```css
/* Sizes */
--text-xs: 0.64rem;
--text-sm: 0.8rem;
--text-base: 1rem;
--text-lg: 1.25rem;
--text-xl: 1.563rem;
--text-2xl: 1.953rem;
--text-3xl: 2.441rem;
--text-4xl: 3.052rem;

/* Weights */
--font-light: 300;
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Spacing (4px grid)

```css
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-12: 3rem;    /* 48px */
```

### Effects

```css
/* Shadows */
--shadow-sm, --shadow-md, --shadow-lg

/* Glows */
--glow-cyan: 0 0 20px rgba(0, 255, 204, 0.4);
--glow-magenta: 0 0 20px rgba(255, 0, 255, 0.4);

/* Transitions */
--duration-fast: 150ms;
--duration-normal: 250ms;
--ease-default: cubic-bezier(0.4, 0, 0.2, 1);
```

## 🛠️ Utility Classes

```css
/* Spacing */
.m-4, .mt-4, .mb-4, .mx-4, .my-4
.p-4, .pt-4, .pb-4, .px-4, .py-4
.gap-4

/* Layout */
.flex, .flex-col, .items-center, .justify-between
.grid, .grid-cols-2, .grid-cols-3

/* Typography */
.text-primary, .text-accent, .text-sm, .text-lg
.font-bold, .uppercase, .tracking-wide

/* Effects */
.glow-cyan, .shadow-md, .rounded-lg
```

## 🎯 Best Practices

1. **Use semantic color aliases** (`--accent-primary`) instead of direct colors (`--color-cyan`) for theme compatibility
2. **Stick to the 4px spacing grid** for consistent layout
3. **Use the type scale** rather than arbitrary font sizes
4. **Leverage utility classes** for quick layout adjustments
5. **Add focus states** to all interactive elements for accessibility
6. **Use glow effects sparingly** - they're powerful but can overwhelm

## 📱 Responsive Design

The system is mobile-first. Use standard media queries:

```css
/* Mobile first */
.container { padding: var(--space-4); }

/* Tablet */
@media (min-width: 768px) {
    .container { padding: var(--space-6); }
}

/* Desktop */
@media (min-width: 1024px) {
    .container { padding: var(--space-8); }
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new components
- Create custom themes
- Improve documentation

## 📄 License

MIT License - feel free to use in personal and commercial projects.

## 🙏 Credits

- Font: [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
- Inspired by cyberpunk aesthetics and Telegram's design polish
- Built with ❤️ by OpenClaw

---

**⚡ Start building cyberpunk interfaces today!**
