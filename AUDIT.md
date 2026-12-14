# Portfolio audit

## Existing project

- The portfolio checkout is S:/withshivam/withshivam. It already uses Next.js 16 App Router, React 19, and Tailwind 4, with JavaScript routes and no lint or TypeScript scripts. The sibling Shlokvani site is a separate Next.js and Sanity workspace.
- The working copy already refactors the home, About, Projects, Contact, and shared shell. It supplies the portrait, profile, email, GitHub, LinkedIn, toolkit, and two documented projects. The blog data contains 20 articles and a matching author page.
- /AboutMe, /Projects, /ContactMe, /ForYou, /Figma, /SocialProfiles, and /Support need migration mappings. /blog, /blog/[slug], and /author/shivam-vishwakarma have genuine content. The sitemap also advertises /Blogs, /Component, and /FigmaDesigns, which do not resolve.
- Two PWA packages, duplicate animation dependencies, template components and starter assets bloat the checkout. Legacy demos contain missing images, placeholder links, and sample profile and project claims. The current contact page offers links only.
- The public library mixes personal and blog artwork with backgrounds, sample artwork, videos, and a partial browser download. Preserve personal materials and published article assets. Remove verified starter and unreachable demo files.
- No résumé PDF, verified education or employers, confirmed availability, application screenshots for the documented projects, or licensed avatar GLB was found in the checkout.

## Reference review

- The homepage opens with a monochrome preloader and reveals a warm split hero, condensed display type, a pointer-follow character, and a compact résumé panel. Mobile uses stacked project stories and a high-contrast menu overlay.
- Scroll reveals stage large words, supporting metadata, service rows, process steps, and the footer. The archive exposes 46 project URLs. Detail layouts generally group the brief, approach, and application or live-site view. All 46 URLs were opened in the browser. Some yielded incomplete first snapshots, and the Samay case study was separately reviewed after it loaded.
- About, Services, and Contact use focused title compositions. Services uses anchored detail sections. Contact pairs a form with next steps. Privacy and Terms are linked from the footer.
- The revised direction uses brick red, deep charcoal, warm off-white, a side-by-side editorial hero, original portrait artwork, and a selective set of the observed interactions.

## Cleanup inventory

- Replaced the old JavaScript route tree and shared layout with `src/app/`. Moved the article data byte for byte, replaced JavaScript configuration with TypeScript, and removed the unused component demos, the legacy hooks and utils, catalog data, and the duplicate UI scaffolds in `components.json` and `seraui.config.json`.
- Replaced the starter SVG files `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, and `window.svg`. The App Router generates robots and manifest responses. The old manifest URL redirects. A retirement worker unregisters the legacy service worker.
- Moved 33 unused files out of `public/images/`, about 211 MB combined. They were `9404939.jpg`, `AdobeStock_190746317_Preview.jpeg`, `all.webp`, `BG.jpg`, `bg1.jpg`, `bg2.jpg`, `bg3.jpg`, `BGBG.jpg`, `BGBG1.png`, `BGV.mp4`, `Character.mp4`, `dark.jpg`, `H16.png`, `Hey.png`, `images5.jpg`, `KK.jpg`, `Linkedin2.png`, `M17.png`, `M26.png`, `my.png`, `New.jpg`, `new.mp4`, `new1.jpg`, `new2.jpg`, `new2.mp4`, `Phone1.png`, `Phone2.png`, `photo.png`, `screen1.png`, `Screen2.png`, `Screen3.png`, `Slide.png`, and `Unconfirmed 876049.crdownload`. The local `portfolio-baseline` backup contains these assets and the pre-migration source, including the uncommitted portfolio edits.
- Removed direct dependencies `@ducanh2912/next-pwa`, `@next/font`, `@react-three/rapier`, `@tabler/icons-react`, `@tailwindcss/typography`, `aceternity`, `class-variance-authority`, `clsx`, `cobe`, `emailjs-com`, `framer-motion`, `lottie-react`, `meshline`, `mini-svg-data-uri`, `next-pwa`, `next-themes`, `react-icons`, `react-simple-typewriter`, `tailwind-merge`, and `tw-animate-css`. Motion remains as the animation entry point for React.

## Verification

### Lint

`npm run lint` passed.

### TypeScript

`npm run typecheck` passed.

### Production build and routes

The Next.js build generated 55 pages and endpoints. All 47 sitemap routes returned an HTTP 200 response with a heading and canonical URL. Verified 11 redirects, four missing-route 404s, the PDF download, the portrait GLB, and the generated Open Graph image.

### Browser

- Checked the homepage at 320, 375, 768, 1024, 1440, and 1920 pixels. Verified keyboard menu navigation and Escape, FAQ toggles, the 3D portrait, the footer letter reveal, and the shadow-only cutout in both About sections.
- Opened all ten demo case studies and checked cover loading and next-project links. The demo labels, illustrated concept captions, and proposed stack descriptions identify these as fictional briefs.
- Verified the contact service prefill and inline validation in the browser. A development submission saved to the local outbox. The production route returned field validation errors as expected. Live email delivery requires sender credentials.

### Lighthouse

Measured the local production homepage with Lighthouse and headless Chrome after reserving the viewport for the loading state.

| Profile | Performance | Accessibility | Best practices | SEO |   LCP |   CLS |
| ------- | ----------: | ------------: | -------------: | --: | ----: | ----: |
| Mobile  |          92 |           100 |            100 | 100 | 3.3 s | 0.013 |
| Desktop |         100 |           100 |            100 | 100 | 0.7 s | 0.002 |
