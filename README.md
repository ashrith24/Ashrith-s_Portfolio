# Srinivasa Ashrith — Portfolio v2 (React + Vite)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

Deploy `/dist` to Vercel or Netlify (framework preset: **Vite**).

## Before you go live

1. **Copy your images** from the old `assets/` folder into `public/assets/` (same file names:
   `PROFILE.png`, `_1.JPG`, `GDG_UIUX_1.jpg` … `IWD_5.jpg`).
2. **Set your email** in `src/data/portfolio.js` → `profile.email`.
3. **Add project screenshots** to `public/assets/projects/` and set each project's `cover`
   in `src/data/portfolio.js`. This is the single biggest upgrade for a designer portfolio.
4. Add `public/assets/og-image.png` (1200×630) for link previews on LinkedIn and WhatsApp.
5. Check `profile.location` and the leadership periods. Some were guessed from context.

## Where things live

```
src/
  data/portfolio.js      ← ALL text, links, projects, images. Edit only this.
  components/            ← one file per section
  hooks/                 ← typewriter, reduced-motion
  styles/global.css      ← design tokens at the top (colours, fonts, radius)
```

## Removed from v1

- `constant.js`, `skills.js`, `collapse.js`: dead code. `constant.js` held another person's
  resume text (Rajkumar Rao / Eroam), and the other two targeted elements that don't exist.
- `font.css`: none of those fonts were used.
- Bootstrap: replaced with about 1,000 lines of focused CSS, which loads less code.
