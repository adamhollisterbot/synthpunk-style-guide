# Integration Guide

How to integrate Synthpunk UI into different project types and frameworks.

## Table of Contents

1. [Plain HTML/CSS](#plain-htmlcss)
2. [React](#react)
3. [Vue](#vue)
4. [Tailwind CSS](#tailwind-css)
5. [Build Tools](#build-tools)

---

## Plain HTML/CSS

### Basic Setup

Copy the CSS files to your project and link them:

```html
<!DOCTYPE html>
<html lang="en" data-theme="synthpunk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    
    <!-- Font -->
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Synthpunk UI -->
    <link rel="stylesheet" href="css/variables.css">
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/typography.css">
    <link rel="stylesheet" href="css/components.css">
    <link rel="stylesheet" href="css/utilities.css">
    <link rel="stylesheet" href="css/animations.css">
    
    <title>My App</title>
</head>
<body>
    <button class="btn btn-primary">Hello Synthpunk!</button>
    
    <!-- Theme Switcher (optional) -->
    <script src="js/theme-switcher.js"></script>
</body>
</html>
```

---

## React

### Component-Based Approach

Create reusable React components that use Synthpunk classes:

```jsx
// Button.jsx
export function Button({ 
    variant = 'primary', 
    size = 'default',
    children,
    ...props 
}) {
    const sizeClass = size !== 'default' ? `btn-${size}` : '';
    
    return (
        <button 
            className={`btn btn-${variant} ${sizeClass}`.trim()}
            {...props}
        >
            {children}
        </button>
    );
}

// Usage
<Button variant="primary" size="lg">Click Me</Button>
<Button variant="secondary">Cancel</Button>
```

### Card Component

```jsx
// Card.jsx
export function Card({ 
    title, 
    children, 
    glow = false,
    badge,
    footer 
}) {
    return (
        <div className={`card ${glow ? 'card-glow' : ''}`}>
            {title && (
                <div className="card-header">
                    <h3 className="card-title">{title}</h3>
                    {badge && <span className={`badge badge-${badge.variant}`}>{badge.text}</span>}
                </div>
            )}
            <div className="card-body">
                {children}
            </div>
            {footer && (
                <div className="card-footer">
                    {footer}
                </div>
            )}
        </div>
    );
}

// Usage
<Card 
    title="System Status" 
    glow 
    badge={{ variant: 'success', text: 'Active' }}
    footer={<Button>View Details</Button>}
>
    <p>All systems operational</p>
</Card>
```

### Setup in Create React App

1. Copy CSS files to `src/styles/`
2. Import in `src/index.js`:

```javascript
import './styles/variables.css';
import './styles/reset.css';
import './styles/typography.css';
import './styles/components.css';
import './styles/utilities.css';
import './styles/animations.css';
```

3. Add font to `public/index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

---

## Vue

### Single File Components

```vue
<!-- Button.vue -->
<template>
    <button 
        :class="buttonClasses"
        v-bind="$attrs"
    >
        <slot />
    </button>
</template>

<script>
export default {
    name: 'SynthButton',
    props: {
        variant: {
            type: String,
            default: 'primary',
            validator: (value) => ['primary', 'secondary', 'ghost', 'danger'].includes(value)
        },
        size: {
            type: String,
            default: 'default',
            validator: (value) => ['sm', 'default', 'lg'].includes(value)
        },
        loading: {
            type: Boolean,
            default: false
        }
    },
    computed: {
        buttonClasses() {
            return [
                'btn',
                `btn-${this.variant}`,
                this.size !== 'default' && `btn-${this.size}`,
                this.loading && 'is-loading'
            ].filter(Boolean).join(' ');
        }
    }
}
</script>
```

### Setup in Vue Project

```javascript
// main.js
import { createApp } from 'vue'
import App from './App.vue'

// Import Synthpunk styles
import './styles/variables.css'
import './styles/reset.css'
import './styles/typography.css'
import './styles/components.css'
import './styles/utilities.css'
import './styles/animations.css'

createApp(App).mount('#app')
```

---

## Tailwind CSS

### Extend Tailwind Theme

Map Synthpunk tokens to Tailwind's configuration:

```javascript
// tailwind.config.js
module.exports = {
    theme: {
        extend: {
            colors: {
                // Map to CSS variables for runtime theming
                'accent': 'var(--accent-primary)',
                'accent-dim': 'var(--accent-primary-dim)',
                'surface': {
                    DEFAULT: 'var(--bg-primary)',
                    elevated: 'var(--bg-elevated)',
                    interactive: 'var(--bg-interactive)',
                },
                'neon': {
                    cyan: 'var(--color-cyan)',
                    magenta: 'var(--color-magenta)',
                    yellow: 'var(--color-yellow)',
                }
            },
            fontFamily: {
                'mono': 'var(--font-mono)',
            },
            borderRadius: {
                'sm': 'var(--radius-sm)',
                'md': 'var(--radius-md)',
                'lg': 'var(--radius-lg)',
            },
            spacing: {
                '1': 'var(--space-1)',
                '2': 'var(--space-2)',
                '3': 'var(--space-3)',
                '4': 'var(--space-4)',
                '6': 'var(--space-6)',
                '8': 'var(--space-8)',
            },
            boxShadow: {
                'glow-cyan': 'var(--glow-cyan)',
                'glow-magenta': 'var(--glow-magenta)',
            }
        }
    },
    plugins: [
        // Custom plugin for Synthpunk components
        function({ addComponents }) {
            addComponents({
                '.btn': {
                    '@apply px-5 py-3 rounded-md font-mono text-sm font-semibold uppercase tracking-wider': {},
                    'transition': 'var(--transition-colors), var(--transition-transform)',
                },
                '.btn-primary': {
                    '@apply bg-accent text-black hover:shadow-glow-cyan': {},
                }
            })
        }
    ]
}
```

---

## Build Tools

### Vite

```javascript
// vite.config.js
import { defineConfig } from 'vite'

export default defineConfig({
    css: {
        preprocessorOptions: {
            // If using PostCSS
            postcss: {
                plugins: [
                    // Your plugins
                ]
            }
        }
    }
})
```

Import in your entry file:

```javascript
// main.js
import './styles/synthpunk.css' // Combined file
```

### Webpack

```javascript
// webpack.config.js
module.exports = {
    module: {
        rules: [
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            }
        ]
    }
}
```

### Parcel

Parcel handles CSS automatically. Just import:

```javascript
import './styles/variables.css'
import './styles/components.css'
// etc.
```

---

## Custom Build Script

Create a combined CSS file for easier distribution:

```bash
# concat-css.sh
cat css/variables.css \
    css/reset.css \
    css/typography.css \
    css/components.css \
    css/utilities.css \
    css/animations.css > dist/synthpunk.css
```

Then minify:

```bash
npx csso dist/synthpunk.css --output dist/synthpunk.min.css
```

---

## CDN Distribution (Future)

Once hosted, you could use:

```html
<link rel="stylesheet" href="https://unpkg.com/synthpunk-ui@1.0.0/dist/synthpunk.min.css">
```

---

## Tips

1. **Always include variables.css first** - other files depend on the CSS custom properties
2. **Use data-theme attribute** on `<html>` for theme switching
3. **Import reset.css** before your own styles to avoid conflicts
4. **Font loading** - Consider self-hosting JetBrains Mono for better performance
5. **Tree-shaking** - Only import the CSS you need (e.g., skip animations.css if not used)

---

Need help with a specific framework? Open an issue on GitHub!
