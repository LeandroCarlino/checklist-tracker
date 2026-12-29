# Checklist Tracker

Minimalist habit tracker built with **Angular 22** (standalone components) to track daily checklists, monthly completion calendars, and dark/light themes with `localStorage` persistence.

**Demo:** https://checklisttracker-neon.vercel.app

## Features

- Daily interactive habit checklist
- Monthly calendar view per habit with real-time completion tracking
- Add and delete custom habits with confirmation modal
- Light and dark theme toggle persisted locally
- 100% client-side persistence via `localStorage`

## Tech Stack

- Angular 22 (standalone components)
- TypeScript 6
- SCSS
- Vitest (`@angular/build:unit-test`)

## Development

```bash
npm install
npm start
```

### Build & Tests

```bash
npm run build
npm test -- --watch=false
```

## License

MIT
