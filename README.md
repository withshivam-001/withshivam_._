# withshivam

Shivam’s portfolio, built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Run locally

Requires Node.js 22.13 or newer.

```bash
npm ci
test -f .env.local || cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local` only when `.env.local` does not exist. Open http://localhost:3000. The site and its résumé are usable with the default environment. To test a successful form submission locally without sending email, set `CONTACT_DEV_OUTBOX=1` in `.env.local`, restart the dev server, and submit the form. Check the ignored `.contact-outbox/` directory for the saved test message.

## Owner panel

1. Open [the local admin page](http://127.0.0.1:3000/admin) while the app is running. For a hosted installation, open `/admin` on your HTTPS domain.
2. Copy only the value after `PORTFOLIO_ADMIN_KEY=` in your private `.env.local` or hosting environment. Paste it into **Private access key** and choose **Sign in**. The session lasts eight hours. Use **Sign out** when finished.
3. Select **Site content & contact** to change the homepage text, Work introduction, search description, public contact details and social links. The private enquiry inbox takes priority over `CONTACT_TO` and the public email. Select **Save site content** to publish.
4. Choose **Add project** or open an existing project. The slug becomes the permanent URL. List one technology per line, with the platform used for filtering first. Upload cover and gallery images up to 4 MB each. Select **Publish project** to update the archive, case study and sitemap.

### Editing the portfolio

- **Enquiries** shows new contact form submissions. Search by name, email or message, mark them read or unread, and use **Reply by email** to open your mail app. The inbox stores messages separately from public pages. Older emails are not imported. When email delivery fails after storage succeeds, the submission stays in the inbox.
- **Photos & CV** changes the homepage portrait, process photos and downloadable résumé. A single public PDF is used throughout the site. The online résumé text is maintained separately.
- **Services** controls the homepage preview, Services page, and corresponding navigation and enquiry labels. Expand a service to change the image, title, introduction and list of deliverables.
- **About** changes the short homepage introduction, biography, headings, principles, portraits, and the three-image gallery. Choose a grid, a featured photo, or a full-width stack.
- **Journal** lists all published posts. Select an existing post to edit or choose **Add article**. Fill in the title, URL slug, summary, date and cover. Add or rearrange sections with headings, subheadings, Markdown paragraphs, optional images and one bullet per line. **Publish article** makes it public immediately. The article date controls sorting.
- Uploads are public files. Upload JPG, PNG or WebP images and PDF résumés up to 4 MB each. To use a file you already put in `public/images` or `public/documents`, type its path without `public`, such as `/images/profile/hero-portrait.webp`. On a hosted site deploy new local files first. Uploads get a new address when their contents change, even when the filename stays the same.

On a fresh installation, generate a random 64-character key using a password manager, set it as `PORTFOLIO_ADMIN_KEY` and restart the server. Login is disabled if the value is missing or shorter than 32 characters. Keep it private. Replacing it and restarting invalidates existing sessions.

Local changes and uploads are stored in `.portfolio-content/portfolio.sqlite`. Stop the server before copying this directory for backup. On a self-hosted server, point `PORTFOLIO_CONTENT_DIR` to persistent storage outside the public folder.

For Vercel, set `PORTFOLIO_ADMIN_KEY`, `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` on the server and redeploy. When both Redis variables are set, the editor reads and writes that shared database. Local SQLite edits do not transfer automatically. Use separate databases for testing and production.

## Checks and deployment

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Deploy the portfolio directory to a Next.js-capable Node.js host. For a Node server, run `npm ci`, `npm run build`, and `npm start`. A Next.js host such as Vercel can run the corresponding build and start steps. Set `SITE_URL` to the production origin before building so canonical URLs, the sitemap, and social metadata use the right domain.

For live contact delivery, set `RESEND_API_KEY` and a verified `CONTACT_FROM` sender in the host’s environment. `CONTACT_TO` can override the profile email. The form validates on the server, limits request size and frequency, checks origin, and uses an idempotency key for email retries. Set both Upstash variables for one shared throttle across instances. For self-hosting behind a proxy, configure `CONTACT_IP_HEADER` only if the proxy overwrites it with the client’s IP. Without delivery credentials, a configured owner inbox can still receive enquiries. If neither is available, the form offers a direct email draft.

Set `PORTFOLIO_AVAILABILITY` to `available`, `limited`, or `unavailable` and rebuild when the status changes. The default displays “Project inquiries.”

## Project structure

```text
public/
  documents/            Downloadable résumé
  icons/                Site and manifest icons
  images/
    profile/            Original portrait derivative and hero artwork
    projects/           Case study cover artwork
    …                     Article images at their existing URLs
  models/               Optimized portrait-relief GLB
  sw.js                 Retires the previous service-worker registration
scripts/                Résumé and relief asset generation
src/
  app/                  App Router pages, API, metadata, and global styles
    about/
    admin/                Owner sign-in, editor and uploads
    api/contact/
    author/shivam-vishwakarma/
    blog/[slug]/
    contact/
    portfolio-media/      Published image responses
    privacy-policy/
    resume/
    services/[slug]/
    terms/
    works/[slug]/
  components/
    journal/            Searchable article archive
    motion/             Scroll effects, headings, and FAQ
    sections/           Shared portfolio sections
    site/               Navigation and footer
    three/              Optional React Three Fiber scene
    work/               Project showcases
  data/                 Profile, articles, projects, services, and skills
  features/contact/     Form validation, delivery, and rate limiting
  lib/                  Shared metadata helpers
```

## Content and visuals

- Edit the profile, project entries, services, or skills in `src/data/`. The 20 article records were migrated byte for byte, with their existing slugs and image URLs. The author page and searchable journal remain available. The old portfolio URLs redirect through `next.config.ts`.
- The résumé PDF uses the same profile, projects, and skills as the website. Regenerate it with `python scripts/build-resume.py` after installing ReportLab and Node.js. Add education and experience after those details are verified.
- The Works archive starts with ten concept projects. Each has interface mockups and a case study. The owner panel saves overrides separately from the starting data in `src/data/projects.ts`. The downloadable résumé is generated separately.
- The interactive portrait is a temporary textured relief with shallow geometry. It reacts to the pointer and has idle movement, but it has no rig or blink animation. The hero starts with the static artwork. The GLB and its renderer load after the visitor enables 3D on a supported device. The renderer pauses offscreen or in a hidden tab and falls back to the static artwork when unavailable.
- `python scripts/build-portrait-relief.py` recreates the GLB from the shipped WebP. The optimized static asset is about 89 KB and the GLB about 166 KB before transport compression.
- GSAP and ScrollTrigger handle scroll choreography, with Lenis for desktop wheel smoothing. Motion handles the menu, FAQ, and route transitions. Reduced-motion preferences disable nonessential effects.
- The shared footer reveals the SHIVAM signature letter by letter as it scrolls into view.

## Artwork

The hero and two project covers were created with the built-in image generator. The reference portfolio supplied design inspiration for the interaction patterns. The artwork uses the following prompts.

- `public/images/profile/hero-portrait.webp` · Create an original premium stylized 3D studio render of Shivam for a creative developer portfolio. Use the supplied personal portrait for facial identity, swept hair, and short beard. Render a waist-up figure in a dark midnight-blue technical jacket with soft cool studio lighting and a transparent background.
- `public/images/projects/farewell.webp` · Create a wide editorial cover for a graduating-class farewell case study. Show a blue-lit empty theater stage from the back of the auditorium with subtle haze, controlled contrast, and dark negative space.
- `public/images/projects/campus.webp` · Create a wide architectural cover for a campus management case study. Show modern concrete and lime-plaster collegiate architecture from a diagonal angle, with repeated window grids and a restrained celadon and forest-green palette.

### Demo cover prompts

The built-in image generator produced each of these interface mockups. They were encoded as 1,280-pixel WebP covers.

- `public/images/projects/fieldnotes.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Tailored dark-ink knowledge library desktop interface on a warm off-white monitor in a quiet reading room, deep spruce textiles, row-based writing and collections UI, tidy typographic rhythm. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/folio-ledger.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Graphite monitor displaying an editorial invoicing dashboard, monochrome navy and violet data panels, a few geometric chart marks and invoice table forms, modern studio dusk lighting. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/canopy.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. A mobile plant-shop product view next to a laptop grid of houseplants, pastel sage backdrop, sunny side light, ceramic pots and restrained charcoal typography. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/wayfind.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Phone and thin tablet lying on a warm limestone surface, showing a muted blue and ivory itinerary interface with an elegant map, route lines and a short day-by-day list. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/tempo-room.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Warm-lit independent recording studio with a desktop screen showing a clean studio schedule interface, amber highlights and a dark burgundy booking calendar grid. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/patchwork.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Community repair workshop bench, makerspace tools neatly arranged, one angled tablet showing a deep green and mint workshop scheduling interface with small icon-led service rows. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/common-table.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Dark walnut table in a neighborhood restaurant, phone displaying an elegant cream and plum dinner menu, matching reservation card on a second device, restrained light and shadows. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/relay.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Minimal charcoal and cyan service status dashboard on a slim dark monitor, real-looking chart-rich technical UI with uptime strip and incident cards, ink-blue studio background. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/archive-radio.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. Independent radio studio with a laptop playing a rust-and-cream radio archive site, distinct audio timeline and episode collection cards, analog equipment and deep amber studio light. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.
- `public/images/projects/frame-lab.webp` · Use case: ui-mockup. Wide 3:2 editorial project cover for a fictional portfolio UI concept. A refined photography proofing web interface on a desktop display, large black-and-white image thumbnails and warm white screen chrome, pale mineral gray studio setting. Focus on a polished product screen and believable art direction, keep the main device and interaction centered-right, leave quieter room at bottom-left for cover lettering added by the website. Original visual composition, no readable brands, promo text, people or watermarks.

See [AUDIT.md](AUDIT.md) for the baseline review, cleanup inventory, and verification results.
