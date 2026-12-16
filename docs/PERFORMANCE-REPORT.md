# Local performance comparison · 16 December 2026

One production build per comparison, the same machine, headless Edge, separate browser contexts, 390 × 844 CSS pixels, motion enabled, same route order. The HTML crawl ran before both samples. PerformanceObserver captured the last LCP candidate and layout shifts without recent input up to 2.3 seconds after load. Transfer is the sum of Resource Timing transfer sizes in KiB, excluding the HTML document. The accessibility script ran after measurement. Browser cache, runtime compilation, image optimizer cache and machine load can change the numbers.

| Route | LCP ms, before → after | Observed shift sum | Subresources KiB |
| --- | ---: | ---: | ---: |
| / | 1744 → 2072 | 0.013 → 0.013 | 529 → 325 |
| /blog | 1220 → 724 | 0.0102 → 0.0103 | 376 → 249 |
| /blog/product-designing-from-idea-to-user-experience | 1136 → 564 | 0.0517 → 0.0198 | 244 → 238 |
| /works | 1840 → 772 | 0 → 0 | 283 → 267 |
| /works/fieldnotes | 412 → 304 | 0.0013 → 0.0013 | 265 → 246 |
| /services | 440 → 320 | 0.0056 → 0.0056 | 367 → 271 |
| /contact | 380 → 336 | 0.0013 → 0.0013 | 356 → 362 |
| /about | 372 → 448 | 0.0034 → 0.0034 | 356 → 362 |

The Journal and product guide showed lower LCP. Home transferred 204 KiB less but LCP increased by 328 ms. About increased by 76 ms. Retest the hero portrait, animation and About portrait with a production CDN and throttled devices before attributing a cause. The entry curtain ends at 1.35 seconds instead of 1.9 seconds. The portrait remains animated. Previously the long entry delayed the largest visible candidate and the short sampling window may miss a later paint.

All sampled pages fit the mobile width. The largest observed shift sum stayed under 0.1. These are short lab observations. A shift sum is a conservative check, not the official CLS session-window calculation. INP requires real interactions over time. No field percentile or ranking result is inferred.

The previous 22 covers occupied 609,903 bytes. The new WebP files occupy 457,968 bytes, about 25% less. The original assets remain available for legacy pointers. Responsive sizes, priority for the lead image and lazy loading for other cards reduce unnecessary transfer. Existing animations still load GSAP and Lenis after interaction. Local fonts use the installed font packages.

After release, monitor mobile and desktop separately over 28 days. Review LCP ≤ 2.5 s, CLS ≤ 0.1 and INP ≤ 200 ms at the 75th percentile. Track service and project views, guide downloads, enquiries and field metrics only when measurement is configured and permitted.
