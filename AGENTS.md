## Nuxt Portfolio Project Agent Instructions

### Setup
- Install dependencies with `bun install`
- Run `npm run postinstall` (automated via `postinstall` script)

### Development
- Start dev server: `npm run dev`, `pnpm dev`, `yarn dev`, or `bun run dev` (serves at http://localhost:3000)

### Production
- Build app: `npm run build`, `pnpm build`, `yarn build`, or `bun run build`
- Preview build: `npm run preview`, `pnpm preview`, `yarn preview`, or `bun run preview`

### Key Scripts
- `generate`: Run `nuxt generate` for static site generation
- `postinstall`: Automatically runs `nuxt prepare` after installation

### Project Structure
- Monorepo: Single-package Nuxt application
- Entry point: `nuxt` CLI commands
- Dependencies: Nuxt 4.7.0, Vue 3.5.46, and modern tooling

### Notes
- No explicit test configuration found in root package.json
- Uses Nuxt defaults for build/preview workflows
- Always respond in Russian when interacting with users