# Muzakkir Shah — Portfolio (Next.js)

A static, content-driven portfolio site. No admin panel, no database —
everything is edited directly in the codebase, in one file.

## Stack

Next.js 14 (App Router), plain JavaScript (no TypeScript), no UI/animation
libraries. Fonts (Bricolage Grotesque, Inter, Poppins) load via
`next/font/google` — this needs an internet connection the first time you
build, since Next.js self-hosts the font files at build time.

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Editing content

Everything on the site — your name, bio, experience highlights, projects,
email, and social links — lives in **`data/site.js`**. That's the only file
you should need to touch for day-to-day updates:

- **Add a new project**: copy one of the objects in the `projects` array,
  give it a unique `id`, fill in the fields. It appears automatically —
  no other file needs to change.
- **Add a project image**: drop the file into `public/images/projects/`
  and set that project's `image` field to `/images/projects/your-file.jpg`.
- **Add your profile photo**: drop it into `public/images/` and set
  `profile.photo` in `data/site.js` to `/images/your-file.jpg`. The hero
  frame is a fixed 4:5 ratio, so a portrait-oriented photo will slot in
  cleanly without any layout adjustment.
- **Social links**: each entry in `socials` has a `url` — currently all
  set to `"#"` as placeholders. Replace with real URLs whenever you have
  them; the icon stays visible either way.

## A couple of things to double-check

- **Email** — `profile.email` is currently `mssupergmail@gmail.com`. That
  looks like it might be missing an `@` before "gmail.com". Fix it in
  `data/site.js` if so.
- This build has three placeholder project rows in `data/site.js` — swap
  in real pieces (or delete extras) whenever you're ready.

## Design notes

- Palette is warm and flat (sand, espresso-brown ink, a single clay/terracotta
  accent) — no blue-gray gradients, no glow, no glassmorphism.
- No motion of any kind: hover states change color/border instantly with no
  transition duration, nothing fades, slides, or animates.
- Layout leans editorial/masthead rather than generic SaaS-template — a
  bordered nav, byline-style labels, and an indexed list for the Work
  section instead of a card grid.

## Deploying

This is a standard Next.js app — deploys as-is to Vercel (the simplest
path, since Vercel built Next.js), Netlify, or any Node host:

```bash
npm run build
npm run start
```

For Vercel: push this folder to a GitHub repo and import it at
vercel.com/new — no configuration needed.
