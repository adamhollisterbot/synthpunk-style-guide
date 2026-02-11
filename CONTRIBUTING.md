# Contributing to Synthpunk UI

First off, thanks for taking the time to contribute! 🎉

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When you create a bug report, include as many details as possible:

- **Use a clear title** for the issue
- **Describe the exact steps** to reproduce the problem
- **Provide specific examples** - code snippets, screenshots
- **Describe the behavior** you observed and what you expected
- **Include browser/OS details**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear title** for the enhancement
- **Provide a detailed description** of the suggested enhancement
- **Explain why this enhancement would be useful**
- **Include mockups or examples** if applicable

### Creating Themes

Want to contribute a new theme? Awesome!

1. Read the [Theme Creation Guide](docs/creating-themes.md)
2. Create your theme JSON in `themes/your-theme-name.json`
3. Test it thoroughly on all components
4. Include screenshots in your PR
5. Document the inspiration and use cases

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** - follow the code style
3. **Test thoroughly** - check all components and examples
4. **Update documentation** if needed
5. **Write a clear commit message**

#### Code Style

- **CSS**: Use existing formatting (2-space indents, organized by section)
- **JavaScript**: ES6+, clear variable names, JSDoc comments
- **HTML**: Semantic markup, proper indentation
- **Comments**: Explain complex logic, use section headers

#### Commit Messages

```
feat: Add modal component

- Created modal base styles
- Added overlay with backdrop blur
- Implemented open/close animations
- Added keyboard (ESC) support
```

Format:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, no logic change)
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Build process, dependencies

### Adding Components

When adding a new component:

1. **Create the CSS** in `css/components.css`
2. **Follow naming convention**: `.component-name`, `.component-name-variant`
3. **Include all states**: hover, focus, active, disabled
4. **Use design tokens**: Reference CSS variables, not hardcoded values
5. **Add to style guide**: Create example in `index.html`
6. **Document usage**: Add to README or create component doc

Example structure:

```css
/* =============================================================================
   YOUR COMPONENT
   ============================================================================= */

.your-component {
    /* Reset */
    
    /* Layout */
    
    /* Colors */
    
    /* Typography */
    
    /* Transitions */
}

/* Variants */
.your-component-variant {
    ...
}

/* States */
.your-component:hover { ... }
.your-component:focus { ... }
.your-component:disabled { ... }
```

### Improving Documentation

Documentation improvements are always welcome:

- Fix typos and grammatical errors
- Clarify confusing explanations
- Add missing examples
- Improve code comments
- Create tutorials or guides

### Testing Checklist

Before submitting a PR, test:

- ✅ **All browsers**: Chrome, Firefox, Safari, Edge
- ✅ **Mobile responsive**: Test at 375px, 768px, 1024px, 1440px
- ✅ **Keyboard navigation**: Tab through interactive elements
- ✅ **Focus states**: All interactive elements have visible focus
- ✅ **Contrast**: Text meets WCAG AA (4.5:1 for normal text)
- ✅ **Themes**: Works with both Synthpunk and Minimal Dark
- ✅ **No console errors**: Check browser console

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/synthpunk-style-guide.git

# Create a branch
git checkout -b feature/your-feature-name

# Open in browser
open index.html

# Make changes and test

# Commit and push
git add .
git commit -m "feat: your feature description"
git push origin feature/your-feature-name
```

## Project Structure

```
synthpunk-style-guide/
├── css/                  # All CSS files
│   ├── variables.css     # Design tokens (edit for global changes)
│   ├── components.css    # Component styles (add new components here)
│   └── ...
├── themes/               # Theme JSON files
├── js/                   # JavaScript
├── docs/                 # Documentation
├── index.html            # Style guide (add component examples here)
└── README.md
```

## Questions?

Feel free to open an issue with the `question` label!

## Code of Conduct

Be respectful, inclusive, and professional. We're all here to build cool stuff together.

---

Thanks for contributing! ⚡
