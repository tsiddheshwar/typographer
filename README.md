# typographer

Theme-aware frontend typography library for text coloring, sizing, and arrangement.

## What it gives you

- Zero-config usage: import and call one function.
- Auto light/dark/system theme handling.
- Default body text color follows theme and applies automatically to unstyled text.
- Utility classes for color, size, line-height, alignment, wrapping, truncation, and stacked flow.
- Semantic color aliases:
  - `.t-red` and `.t-danger`
  - `.t-yellow` and `.t-caution`
  - `.t-orange` and `.t-warning`
  - `.t-green` and `.t-success`
  - `.t-blue` and `.t-info`

## Install

```bash
npm install typographer
```

## Quick start

```ts
import typographer from "typographer";

typographer();
```

This injects styles and sets `data-typographer-theme` on the `html` element.

## Theme control

```ts
import typographer from "typographer";

const t = typographer({ theme: "system" });

// later

t.setTheme("dark");
```

## Utility examples

```html
<p class="t-danger t-lg t-bold">Payment failed</p>
<p class="t-warning t-sm">Session about to expire</p>
<p class="t-info t-center t-relaxed">Informational message</p>
<div class="t-flow">
  <p>Title</p>
  <p class="t-muted">Subtitle</p>
</div>
```

## Framework usage

This package is DOM/CSS based, so it works with static HTML and any web framework (React, Vue, Angular, Svelte) without extra setup.

For non-DOM usage (for example native UI styling), use token helpers:

```ts
import { getThemeTokens, getTypographyScale } from "typographer";

const colors = getThemeTokens("dark");
const scale = getTypographyScale();
```

## API

- `typographer(options?)`
- `getThemeTokens(theme?)`
- `getTypographyScale()`

`options`:

- `theme`: `"light" | "dark" | "system"` (default: `"system"`)
- `autoApply`: `boolean` (default: `true`)
- `classPrefix`: `string` (default: `"t"`)
- `baseFontSize`: `string` (default: `"16px"`)
- `baseLineHeight`: `string` (default: `"1.5"`)

## Development

```bash
npm install
npm run build
npm test
```
