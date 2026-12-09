# Rocky Life Eco Resort

Guest-facing website for Rocky Life Eco Resort, Elpitiya, Sri Lanka.
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion.

```
npm install
npm run dev     # http://localhost:3000
npm run build
npm run start
```

- Brand name, contact details and navigation: `src/config/site.ts`
- Page copy and content: `src/data/*.ts` and the files in `src/app/`
- Photos: `public/images/{hero,stay,place}`, registered with alt text in `src/data/images.ts`
- Logos: `public/brand/`
- Original client files live in `client-source/` on the owner's machine only (git-ignored: the repository is public and the folder holds private details)
- Project context, decisions and open items for the owner: `../CLAUDE.md` (kept outside the repository)

Set `NEXT_PUBLIC_SITE_URL` to the production domain for correct canonical, sitemap and social-preview URLs.
