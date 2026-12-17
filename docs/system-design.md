# Kaiman — System design (portable)

Extracted from **landing-kaiman** for reuse in another project. Stack reference: Astro + Tailwind CSS v4 + TypeScript. Tokens live in `tailwind.config.ts` and `@theme` in `src/styles/global.css`.

**Production origin:** `https://www.kaimanstudio.ai`

---

## 1. Brand assets (URLs)

Use absolute production URLs, or copy files from `public/` into the new repo.

| Asset | Path in repo | Production URL |
| --- | --- | --- |
| Wordmark (header / footer landing) | `public/brand/kaiman-logo.png` | https://www.kaimanstudio.ai/brand/kaiman-logo.png |
| Mark / app icon (blog, admin) | `public/brand/logo.png` | https://www.kaimanstudio.ai/brand/logo.png |
| Favicon PNG (landing) | `public/brand/favicon.png` | https://www.kaimanstudio.ai/brand/favicon.png |
| Favicon ICO | `public/favicon.ico` | https://www.kaimanstudio.ai/favicon.ico |
| Favicon 32 | `public/favicon-32x32.png` | https://www.kaimanstudio.ai/favicon-32x32.png |
| Favicon 16 | `public/favicon-16x16.png` | https://www.kaimanstudio.ai/favicon-16x16.png |
| Apple touch | `public/apple-touch-icon.png` | https://www.kaimanstudio.ai/apple-touch-icon.png |
| OG default (blog) | `public/og-default.png` | https://www.kaimanstudio.ai/og-default.png |
| OG social (landing meta) | Vercel Blob | https://cmylqqaypknpci5z.public.blob.vercel-storage.com/images/5f788c45-c0da-42ca-95b8-7f48eea5172d-kaiman-og.png |

### Suggested `<head>` favicons

```html
<link rel="icon" type="image/png" href="https://www.kaimanstudio.ai/brand/favicon.png" />
<link rel="icon" href="https://www.kaimanstudio.ai/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="https://www.kaimanstudio.ai/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="https://www.kaimanstudio.ai/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="https://www.kaimanstudio.ai/apple-touch-icon.png" />
<meta name="theme-color" content="#6B48E9" />
```

### Logo usage

- **Landing chrome:** `kaiman-logo.png` (wordmark).
- **Blog / admin / compact mark:** `logo.png` (icon), often on `bg-black` rounded square.

---

## 2. Color system

### Primary (Wizard violet)

| Token | Hex |
| --- | --- |
| `primary` / `primary-600` | `#6B48E9` |
| `primary-100` | `#EBEAFD` |
| `primary-200` | `#D8D7FD` |
| `primary-300` | `#BBB7FB` |
| `primary-400` | `#998EF7` |
| `primary-500` | `#7660F2` |
| `primary-700` | `#552DD4` |
| `primary-800` | `#4725B2` |
| `primary-900` | `#3B2092` |

### Ink / surfaces (landing dark)

| Role | Hex | Notes |
| --- | --- | --- |
| `ink` | `#000000` | Deep black |
| `ink-100` … `ink-400` | `#181818` → `#313131` | Elevated dark UI |
| Band night | `#01001E` | Section background (`bg-[#01001E]`) |
| Card / panel purple | `#18154E` | Cards on dark/white sections |
| Plan title gradient end | `#3730B4` | With `#18154E` |

### Black scale (blog / admin)

| Token | Hex |
| --- | --- |
| `black` | `#212121` |
| `black-capsule` | `#363636` |
| `black-capsule-hover` | `#616161` |
| `black-stroke` | `#404040` |
| `black-panel` | `#1a1a1a` |

### Status

| Token | Hex |
| --- | --- |
| `error` / `error-500` | `#ff6b6b` |
| `error-100` | `#FFE5E5` |
| `error-700` | `#C93A3A` |
| `success` / `success-500` | `#80ff91` |
| `success-100` | `#E8FFEB` |
| `success-700` | `#3BB84F` |
| `warning` | `#FCD34D` |

### Feature accents (tools / modes)

| Token | Hex |
| --- | --- |
| `feature-analysis` | `#2563EB` |
| `feature-image` | `#DB2777` |
| `feature-creators` | `#16A34A` |
| `feature-video` | `#EA580C` |
| `feature-script` | `#0891B2` |
| `feature-presentation` | `#A204CA` |
| `feature-audio` | `#9F1239` |

### Signature gradients

```css
/* Hero / section titles (cyan → violet) */
background-image: linear-gradient(90deg, #00cfff 0%, #7149fb 100%);

/* Plans title */
background-image: linear-gradient(90deg, #18154e 0%, #3730b4 100%);
```

Gradient text utility (required for Safari / Electron):

```css
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
}
```

### CSS variables (drop-in)

```css
:root {
  --color-primary: #6b48e9;
  --color-primary-100: #ebeafd;
  --color-primary-200: #d8d7fd;
  --color-primary-300: #bbb7fb;
  --color-primary-400: #998ef7;
  --color-primary-500: #7660f2;
  --color-primary-700: #552dd4;
  --color-primary-800: #4725b2;
  --color-primary-900: #3b2092;

  --color-ink: #000000;
  --color-band: #01001e;
  --color-panel: #18154e;
  --color-black: #212121;
  --color-stroke: #404040;
  --color-white: #ffffff;

  --gradient-title: linear-gradient(90deg, #00cfff 0%, #7149fb 100%);
  --gradient-plans: linear-gradient(90deg, #18154e 0%, #3730b4 100%);

  --font-display: 'Space Grotesk', ui-sans-serif, system-ui, sans-serif;
  --font-body: 'Quicksand', ui-sans-serif, system-ui, sans-serif;
  --ease-brand: cubic-bezier(0.22, 1, 0.36, 1);
}
```

---

## 3. Typography

| Role | Family | Weights used | Tailwind / CSS |
| --- | --- | --- | --- |
| Display / headlines | **Space Grotesk** | 500, 600, 700 | `font-display`, `font-headline` |
| Body / UI | **Quicksand** | 400, 500, 600, 700 | `font-sans`, `font-body` |

### Packages

```bash
pnpm add @fontsource/space-grotesk @fontsource/quicksand
```

```css
@import '@fontsource/space-grotesk/500.css';
@import '@fontsource/space-grotesk/600.css';
@import '@fontsource/space-grotesk/700.css';
@import '@fontsource/quicksand/400.css';
@import '@fontsource/quicksand/500.css';
@import '@fontsource/quicksand/600.css';
@import '@fontsource/quicksand/700.css';
```

### Scale cues (landing)

- Section H2: `clamp(1.65rem, 3.4vw, 2.75rem)`, `font-semibold`, `leading-[1.08]`, `tracking-tight`
- Large display: `clamp(2.15rem, 5vw, 3.75rem)`
- Body: `~0.95rem–1rem`, `leading-relaxed`, often `text-neutral-300` on dark / `text-ink/75` on white
- Eyebrows: `text-xs`–`text-sm`, `tracking-[0.14em]`, sometimes `uppercase`, accent `text-primary-300`

### Blog (Quiet Signal)

- Display: `clamp(2.75rem, 6vw, 3.75rem)`, weight 700, tracking `-0.02em`
- Body: `1rem`, weight 500, line-height `1.625`
- Selection: bg `#D8D7FD`, text `#212121`
- Focus: `2px solid #6B48E9`, offset `4px`

---

## 4. Layout

| Token / pattern | Value |
| --- | --- |
| Landing shell | `max-w-[1920px]`, padding `px-8 sm:px-12 lg:px-20` |
| Header / footer content | `max-w-content` → `72rem` |
| Long copy (legal) | `max-w-3xl` / `lg:max-w-4xl` (readable measure) |
| Copy measure (blog token) | `max-w-copy` → `42rem` |
| Section vertical rhythm | `py-14 sm:py-16 lg:py-20` (typical) |

---

## 5. Radius & spacing

### Radius

| Token | Value |
| --- | --- |
| `sm` | `0.125rem` |
| `DEFAULT` | `0.25rem` |
| `md` | `0.375rem` |
| `lg` | `0.5rem` |
| `xl` | `0.75rem` |
| `2xl` | `1rem` |

Landing cards often use `rounded-2xl` / `rounded-3xl` with `border-white/10`.

### Spacing scale (named)

| Token | Value |
| --- | --- |
| `gap-tight` | `0.25rem` |
| `gap-chip` | `0.5rem` |
| `gap-control` | `0.75rem` |
| `gap-section` | `1rem` |
| `gap-block` | `1.5rem` |
| `gap-page` | `2rem` |

---

## 6. Motion

| Name | Value |
| --- | --- |
| Brand easing | `cubic-bezier(0.22, 1, 0.36, 1)` → `--ease-brand` / `ease-brand` |
| Blog fade | `cubic-bezier(0.16, 1, 0.3, 1)` |
| CTA / button | same as blog fade (`--k-btn-ease`) |

Always respect `prefers-reduced-motion: reduce` (disable decorative animation).

---

## 7. Components to port

### Buttons (`.k-btn`)

Webdrift-style CTA: wipe fill + text roll. Source: `src/styles/global.css` (`.k-btn*`) + `src/components/ui/Button.astro`.

| Variant | Background | Text | Fill on hover |
| --- | --- | --- | --- |
| Primary | `#6B48E9` | white | white bg → black text |
| Secondary | transparent + white line | white | `#6B48E9` fill |
| Ghost | transparent | white | white/10 |

Heights: `md` `3.25rem`, `sm` `2.5rem`. Font: Space Grotesk 600.

### Cards (landing)

- Dark card: `bg-[#18154E] border border-white/10 rounded-2xl`
- Night band: `bg-[#01001E]`
- Light section: `bg-white` + `text-ink`

### Borders / hairlines

- Dark UI: `border-white/10` or `border-white/[0.06]`
- Header chip: `border-black-stroke` (`#404040`)

---

## 8. Tailwind extend (copy-paste)

From `tailwind.config.ts` — extend your theme with the same `colors`, `fontFamily`, `maxWidth`, `borderRadius`, `spacing`, and `transitionTimingFunction.brand` blocks.

Prefer semantic classes (`bg-primary`, `text-primary-300`, `font-display`) over raw hex when a token exists. Landing night/panel surfaces `#01001E` / `#18154E` are still used as one-offs in markup; promote them to tokens in the new project if you reuse them often:

```ts
surface: {
  night: '#01001E',
  panel: '#18154E',
},
```

---

## 9. Voice / copy (for consistency)

- Tone: neutral, descriptive, clear. No hype slogans.
- Locales: `es` (default), `en` — keep meaning aligned.
- Contact: `info@kaimanstudio.ai`
- Product: Kaiman / Kaiman Studio · Agency credit: Alerta

---

## 10. Checklist to bring styles over

1. Copy brand files from `public/brand/` (+ root favicons if needed), or hotlink the production URLs above.
2. Install Space Grotesk + Quicksand (`@fontsource/...`).
3. Paste CSS variables + `.text-gradient` + `.k-btn*` (or reimplement buttons in the new stack).
4. Mirror primary / ink / black / feature / status palettes.
5. Set shell max-width `1920px` if matching the landing canvas.
6. Use cyan→violet gradient for accent titles; violet `#6B48E9` as the only brand accent voice.
7. Theme color / focus rings: `#6B48E9`.

---

## Source files in this repo

| What | Where |
| --- | --- |
| Tokens | `tailwind.config.ts` |
| CSS entry + utilities | `src/styles/global.css` |
| Blog design notes | `DESIGN.md` |
| Living visual log | `docs/design-learning.md` |
| Button | `src/components/ui/Button.astro` |
| Landing shell / surfaces | `src/components/sections/WireframeLanding.astro` |
