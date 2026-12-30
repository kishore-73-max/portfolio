# Satya Kishore Gollapalli — Personal Portfolio

Personal engineering and cybersecurity portfolio for **Satya Kishore Gollapalli**, B.Tech Information Technology student at Vishnu Institute of Technology, Bhimavaram (Class of 2029).

- **Live Site:** [https://portfolio-zeta-puce-nxn0iysngp.vercel.app/](https://portfolio-zeta-puce-nxn0iysngp.vercel.app/)
- **GitHub:** [https://github.com/kishore-73-max/portfolio](https://github.com/kishore-73-max/portfolio)

## Tech Stack

- **Framework:** Next.js 16 (App Router, static export via `output: "export"`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 with custom dark editorial palette
- **Typography:** Space Grotesk, Manrope, and IBM Plex Mono (`next/font/google`)
- **Motion:** GSAP + ScrollTrigger (scroll-triggered reveals, timeline progression, active nav tracking, `prefers-reduced-motion` support)
- **Icons:** `lucide-react`

## Featured Projects

1. **LINKVYUH** — Android cybersecurity application focused on phishing and malicious-link detection ([GitHub](https://github.com/kishore-73-max/LINKVYUH-android))
2. **AEGIX** — Memory-powered cybercrime investigation intelligence concept using Retain, Recall, and Reflect ([GitHub](https://github.com/kishore-73-max/AEGIX))
3. **VOICERA** — AI-powered voice automation for businesses ([voicera.in](https://voicera.in) · [GitHub Docs](https://github.com/kishore-73-max/VOICERA))

## Local Development & Build

```bash
npm install
npm run dev
```

To run type checks, lint, and generate the static production export in `out/`:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Updating Content

All portfolio copy, project case studies, skills, milestones, learning roadmap items, and contact links live in a single typed file:

- `src/content/site.ts`
