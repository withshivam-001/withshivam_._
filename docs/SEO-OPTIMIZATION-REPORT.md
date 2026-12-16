# WithShivam SEO implementation · 16 December 2026

## Scope and decisions

Local production build verified. No deployment, Google account changes or email deliveries were performed. The eight-day Search Console snapshot informed priority, not a forecast. The public brand remains Shivam. The historical author URL stays in the sitemap. The old résumé redirects permanently to Services and remains outside the sitemap. No education, client results, unconfirmed tools or location were added. New concept notes are proposed checks, not claims of user research.

## Changes

- Replaced the 22 bundled covers with versioned 1260 × 720 WebP illustrations. Regenerate with Node 22 and the installed dependencies using **node scripts/journal-art.mjs**. Add an illustration alongside its slug when extending the generator. Old cover files remain for cached URLs. Saved posts retain owner text and custom artwork. Saved copies of the previous default paths adopt the new artwork. Owner overrides remain in effect.
- All 22 articles retain their original copy, titles, dates, links and metadata. Only cover images and corresponding alt text changed. Performance figures describe the earlier SEO test build.
- Added visible article contents, breadcrumb navigation and an HTML directory for articles beyond the first nine. Linked services to relevant projects, kept enquiry links and added responsive design review prompts to the original concepts where applicable.
- Updated home, work, contact, services titles. Centralized absolute canonical and social URLs. The graph connects the author, site and individual pages. The sitemap draws on public portfolio and journal records, excluding private routes and redirects. Posts use existing date data. Other pages omit last-modified values when no reliable timestamp exists.
- Added a basic content security policy for base URLs, embedded objects and framing, plus referrer, MIME and permissions headers. This is a partial policy. Test script and style restrictions in report-only mode before tightening them around Next.js scripts and the intro. The existing API validates request origin, body length, fields, spam trap and rate limits.
- Moved the route loading fallback to Admin. Streaming it at the root caused unknown article, project and service slugs to emit 200 before the lookup finished. All three now emit 404 in crawler tests.

## Verification

Production build and TypeScript passed. ESLint returned zero errors and four existing unused-variable warnings in the generated .github/modernize runtime. Production dependency audit returned zero known advisories. The sitemap parsed as XML with 46 unique destinations. All returned 200. No duplicate titles, descriptions, missing H1s, canonical mismatches, internal route or local image failures were found. All 52 distinct rendered image request URLs and the guide returned usable responses. Robots references the HTTPS sitemap and disallows admin and API paths.

Local JSON-LD parsing and structural checks covered 46 site and page records, 45 breadcrumb lists, 22 BlogPosting and ImageObject pairs, 10 CreativeWork entries, five services and the work listing. All 22 article Open Graph and Twitter images use the new version. This checks structure and internal consistency. It does not certify rich-result eligibility. After deployment test representative URLs in [Schema Markup Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results).

The mobile axe-core runs found no violations in the selected WCAG A/AA rule sets on the eight routes in the performance report. This is not a complete WCAG conformance determination. Tested mobile and desktop rendering, the first keyboard focus target, Journal search and contents links. The browser exercised an intercepted four-step submission. An invalid request returned 400. Verify delivery in the real inbox separately with an authorized test. Check screen reader announcements, zoom and high contrast manually.

## Release and Google follow-up

1. Deploy the source, new image assets and configuration with the same durable portfolio storage. Keep SITE_URL set to https://www.withshivam.online and retain DNS verification records. Compare the deployed author, first article, images and service list with the local version before requesting a crawl.
2. No tracking ID was supplied. Set GOOGLE_SITE_VERIFICATION only for an existing HTML verification token. Set NEXT_PUBLIC_GA_ID to the correct web stream ID before rebuilding only after the appropriate analytics and consent arrangements are in place. Check for an existing host-injected tag first. The optional [GA4 tag](https://developers.google.com/analytics/devguides/collection/ga4/views) uses automatic page views. Confirm one page view per navigation including browser history. Use paths for work and service reports. Verify guide_download, generate_lead and web_vital in DebugView. A successful form response measures acceptance, not confirmed email delivery. Mark generate_lead as a key event. No form values are included in these custom events.
3. In the verified Search Console property, open Sitemaps and submit [sitemap.xml](https://www.withshivam.online/sitemap.xml). Check the processing result and crawl errors. Use [URL Inspection](https://support.google.com/webmasters/answer/9012289) on the three guides below. Test live, verify the selected canonical and request indexing once per updated URL.
   - [Product design](https://www.withshivam.online/blog/product-designing-from-idea-to-user-experience)
   - [UX tools](https://www.withshivam.online/blog/best-free-and-paid-tools-for-ui-ux-designers)
   - [AI skills](https://www.withshivam.online/blog/top-ai-skills-you-should-learn)
4. Record deployment date. Compare equal periods for clicks, impressions, CTR, position and accepted enquiries. Segment brand queries containing Shivam or WithShivam separately from non-branded searches. Review mobile and desktop. Use 28-day field data where available. Indexing, rankings and AI citations are not guaranteed.

## Implementation files

- .env.example
- next.config.ts
- scripts/journal-art.mjs
- src/app/about/page.tsx
- src/app/admin/loading.tsx
- src/app/author/shivam-vishwakarma/page.tsx
- src/app/blog/[slug]/page.tsx
- src/app/blog/page.tsx
- src/app/contact/page.tsx
- src/app/globals.css
- src/app/layout.tsx
- src/app/loading.tsx
- src/app/motion.css
- src/app/page.tsx
- src/app/privacy-policy/page.tsx
- src/app/services/[slug]/page.tsx
- src/app/services/page.tsx
- src/app/services/showcase.tsx
- src/app/sitemap.ts
- src/app/terms/page.tsx
- src/app/works/[slug]/page.tsx
- src/app/works/page.tsx
- src/components/journal/journal.tsx
- src/components/sections/home-sections.tsx
- src/components/site/analytics.tsx
- src/components/site/breadcrumbs.tsx
- src/components/site/schema.tsx
- src/components/three/avatar.tsx
- src/data/articles.json
- src/features/contact/form.tsx
- src/lib/metadata.ts
- src/lib/portfolio-content.ts
- public/images/journal/*-v2.webp (22 covers)

See SEO-AUDIT.md, KEYWORD-STRATEGY.md, CONTENT-ROADMAP.md and PERFORMANCE-REPORT.md for the baseline, intent map, next editorial decisions and measured trade-offs.
