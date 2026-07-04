# NinjArchi Logo Usage Guide

This guide helps AI assistants (Claude Code, OpenAI Codex CLI, Gemini CLI) select the appropriate NinjArchi logo for different contexts.

## Available Logo Files

### Horizontal Logos (Wide Format)

- **`NinjArchi_Logo_Horizontal_Dark.svg`** - Dark logo on light backgrounds
- **`NinjArchi_Logo_Horizontal_Light.svg`** - Light logo on dark backgrounds

**Aspect Ratio:** ~3:1 (wide)

### Stacked Logos (Square Format)

- **`NinjArchi_Logo_Stacked_Dark.svg`** - Dark logo on light backgrounds
- **`NinjArchi_Logo_Stacked_Light.svg`** - Light logo on dark backgrounds

**Aspect Ratio:** ~1:1 (square)

### Mark/Icon (Icon Only)

- **`NinjArchi_Mark_Dark.svg`** - Dark icon on light backgrounds
- **`NinjArchi_Mark_Light.svg`** - Light icon on dark backgrounds

**Aspect Ratio:** 1:1 (square, compact)

### Banner Images

- **`ninjarchi-banner-light.svg`** - Version-agnostic SVG banner (1600x400px)

---

## Decision Tree for Logo Selection

### 1. Determine Layout Constraint

**Is the space WIDE (≥2:1 aspect ratio)?**
→ Use **Horizontal** logos

**Is the space SQUARE or TALL (≤1.5:1 aspect ratio)?**
→ Use **Stacked** logos

**Is the space VERY SMALL (<64px)?**
→ Use **Mark** (icon only)

### 2. Determine Background Color

**Light background (white, light gray, light colors)?**
→ Use **Dark** version

**Dark background (black, dark gray, dark colors)?**
→ Use **Light** version

**Variable or unknown background?**
→ Use **Dark** version (safer default)

---

## Use Cases and Recommendations

### Documentation (Markdown/HTML)

**README.md header:**

```markdown
![NinjArchi - Enterprise Architecture Governance Toolkit](docs/assets/ninjarchi-banner-light.svg)
```

→ Use: `ninjarchi-banner-light.svg` (version-agnostic SVG, recommended)

**Inline logo in documentation:**

```markdown
![NinjArchi Logo](docs/assets/NinjArchi_Logo_Horizontal_Dark.svg)
```

→ Use: `NinjArchi_Logo_Horizontal_Dark.svg` (assumes light background)

### Website Headers/Footers

**Website header (light theme):**

```html
<img src="assets/NinjArchi_Logo_Horizontal_Dark.svg" alt="NinjArchi" height="40">
```

→ Use: `NinjArchi_Logo_Horizontal_Dark.svg`

**Website footer (dark theme):**

```html
<img src="assets/NinjArchi_Logo_Horizontal_Light.svg" alt="NinjArchi" height="32">
```

→ Use: `NinjArchi_Logo_Horizontal_Light.svg`

### Social Media

**Twitter/X profile picture (square):**
→ Use: `NinjArchi_Mark_Dark.svg` or `NinjArchi_Stacked_Dark.svg`

**LinkedIn banner (wide):**
→ Use: `NinjArchi_Logo_Horizontal_Dark.svg` or `ninjarchi-banner-light.svg`

**GitHub repository social preview (1280x640):**
→ Use: `ninjarchi-banner-light.svg` (crop/resize as needed)

### Presentation Slides

**Title slide (light background):**
→ Use: `NinjArchi_Logo_Stacked_Dark.svg` or `NinjArchi_Logo_Horizontal_Dark.svg`

**Dark slide:**
→ Use: `NinjArchi_Logo_Stacked_Light.svg` or `NinjArchi_Logo_Horizontal_Light.svg`

**Footer logo (small, continuous across slides):**
→ Use: `NinjArchi_Mark_Dark.svg` (light background) or `NinjArchi_Mark_Light.svg` (dark background)

### Email Signatures

**Corporate email signature:**
→ Use: `NinjArchi_Logo_Horizontal_Dark.svg` (40-50px height)

**Newsletter header:**
→ Use: `ninjarchi-banner-light.svg` or `NinjArchi_Logo_Horizontal_Dark.svg`

### Favicons/App Icons

**Favicon (16x16, 32x32):**
→ Use: `NinjArchi_Mark_Dark.svg` (convert to ICO)

**iOS app icon (180x180):**
→ Use: `NinjArchi_Mark_Dark.svg` (export to PNG with solid background)

**Android app icon (192x192):**
→ Use: `NinjArchi_Mark_Dark.svg` (export to PNG with solid background)

### GitHub/GitLab

**GitHub repository avatar:**
→ Use: `NinjArchi_Mark_Dark.svg` or `NinjArchi_Stacked_Dark.svg`

**README.md badge/icon:**

```markdown
![NinjArchi](docs/assets/NinjArchi_Mark_Dark.svg)
```

→ Use: `NinjArchi_Mark_Dark.svg` (small, inline)

### VS Code Extension

**Extension icon (128x128):**
→ Use: `NinjArchi_Mark_Dark.svg`

**Extension banner:**
→ Use: `ninjarchi-banner-light.svg`

### Business Cards

**Horizontal business card:**
→ Use: `NinjArchi_Logo_Horizontal_Dark.svg` (left side) or `NinjArchi_Logo_Horizontal_Light.svg` (dark card)

**Vertical business card:**
→ Use: `NinjArchi_Logo_Stacked_Dark.svg` (top) or `NinjArchi_Logo_Stacked_Light.svg` (dark card)

---

## Quick Reference Table

| Context | Layout | Background | Recommended File |
|---------|--------|------------|------------------|
| **README header** | Wide | Light | `ninjarchi-banner-light.svg` |
| **Website nav** | Wide | Light | `NinjArchi_Logo_Horizontal_Dark.svg` |
| **Website footer** | Wide | Dark | `NinjArchi_Logo_Horizontal_Light.svg` |
| **Social profile** | Square | Light | `NinjArchi_Stacked_Dark.svg` |
| **Favicon** | Tiny | Light | `NinjArchi_Mark_Dark.svg` |
| **Presentation title** | Square | Light | `NinjArchi_Logo_Stacked_Dark.svg` |
| **Presentation footer** | Tiny | Light | `NinjArchi_Mark_Dark.svg` |
| **Email signature** | Wide | Light | `NinjArchi_Logo_Horizontal_Dark.svg` |
| **App icon** | Square | Solid | `NinjArchi_Mark_Dark.svg` |
| **Inline doc logo** | Wide | Light | `NinjArchi_Logo_Horizontal_Dark.svg` |

---

## AI Assistant Instructions

When an AI assistant (Claude Code, Codex CLI, Gemini CLI) needs to:

1. **Generate documentation with a logo:**
   - Use `ninjarchi-banner-light.svg` for main README headers (version-agnostic)
   - Use `NinjArchi_Logo_Horizontal_Dark.svg` for section headers
   - Use `NinjArchi_Mark_Dark.svg` for inline icons

2. **Create a website:**
   - Use `NinjArchi_Logo_Horizontal_Dark.svg` in navigation (light theme)
   - Use `NinjArchi_Logo_Horizontal_Light.svg` in footer (dark theme)
   - Use `NinjArchi_Mark_Dark.svg` for favicon

3. **Build a presentation:**
   - Use `NinjArchi_Logo_Stacked_Dark.svg` for title slides
   - Use `NinjArchi_Mark_Dark.svg` for slide footers
   - Use `NinjArchi_Logo_Horizontal_Dark.svg` for wide slides

4. **Design social media graphics:**
   - Use `NinjArchi_Stacked_Dark.svg` for profile pictures
   - Use `ninjarchi-banner-light.svg` for cover images
   - Use `NinjArchi_Mark_Dark.svg` for small thumbnails

5. **Generate HTML/CSS:**

   ```html
   <!-- Light background -->
   <img src="docs/assets/NinjArchi_Logo_Horizontal_Dark.svg" alt="NinjArchi" class="logo">

   <!-- Dark background -->
   <img src="docs/assets/NinjArchi_Logo_Horizontal_Light.svg" alt="NinjArchi" class="logo-dark">
   ```

6. **When in doubt:**
   - Default to **Horizontal Dark** for most documentation
   - Default to **Stacked Dark** for square spaces
   - Default to **Mark Dark** for icons/favicons

---

## File Format Notes

- **All logos are SVG** = Infinitely scalable without quality loss
- **Use SVG directly** whenever possible (web, documentation)
- **Convert to PNG/ICO** only when required (favicons, email clients, old systems)

---

## Color Values

### Dark Logos

- Primary: `#1A1A1A` (near black)
- Secondary: `#4A4A4A` (dark gray)

### Light Logos

- Primary: `#FFFFFF` (white)
- Secondary: `#F5F5F5` (off-white)

---

## Don'ts

❌ **Don't** use horizontal logos in square spaces (they'll be too small)
❌ **Don't** use stacked logos in wide spaces (they'll look cramped)
❌ **Don't** use dark logos on dark backgrounds
❌ **Don't** use light logos on light backgrounds
❌ **Don't** stretch or distort logos (maintain aspect ratio)
❌ **Don't** add filters, effects, or modifications to logos
❌ **Don't** use logos smaller than 24px height (use Mark instead)

---

## Examples of Correct Usage

### ✅ Good: README Header

```markdown
# NinjArchi - Enterprise Architecture Governance Toolkit

![NinjArchi - Enterprise Architecture Governance Toolkit](docs/assets/ninjarchi-banner-light.svg)
```

### ✅ Good: Website Navigation

```html
<nav style="background: white;">
  <img src="assets/NinjArchi_Logo_Horizontal_Dark.svg" height="40" alt="NinjArchi">
</nav>
```

### ✅ Good: Dark Mode Website

```html
<header style="background: #1a1a1a;">
  <img src="assets/NinjArchi_Logo_Horizontal_Light.svg" height="40" alt="NinjArchi">
</header>
```

### ✅ Good: Social Media Profile

```html
<!-- 400x400 square space -->
<img src="assets/NinjArchi_Stacked_Dark.svg" alt="NinjArchi Profile">
```

### ✅ Good: Favicon

```html
<link rel="icon" type="image/svg+xml" href="assets/NinjArchi_Mark_Dark.svg">
```

---

**Questions?** This guide is for AI assistants. For human brand guidelines, see the main NinjArchi documentation.
