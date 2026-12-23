# Portfolio SEO audit

**Production URL** https://rmuralikumar.vercel.app/  
**Primary name** Murali Kumar R  
**Alternate name** R Murali Kumar

## Repository and production baseline

The portfolio uses Next.js 16.3.8 App Router, React 19.2.8 and TypeScript. The Vercel project uses the Next.js framework preset in `vercel.json`. The homepage, metadata files and project case studies are statically generated. The Node.js contact API remains a separate route for Turnstile verification and SMTP delivery.

| Area | Finding and change |
| --- | --- |
| Identity and metadata | The homepage title used only the primary name, the description was longer, and the layout applied the homepage canonical to every route. The homepage now uses the requested title and description. Each case study sets its own canonical, title, description and social image. Removed the HTML meta keywords. |
| Crawlability and navigation | The live homepage already returned all 12 project cards in its initial HTML. Project detail content previously depended on JavaScript and query-string URLs. Nine cards now expose crawlable links to static case studies. A regular click still opens the existing in-place view. Opening the link directly or in a new tab opens its standalone case study. |
| Duplicate and missing URLs | Existing `/?project=<slug>` links still open the showcase and canonicalize to the homepage. They stay out of the sitemap along with section anchors and tracking variants. Unknown routes and invalid project slugs return HTTP 404. |
| Production indexing controls | The existing production homepage returned 200 with `index, follow` in the HTML and no `X-Robots-Tag` header. Keep `/api/` excluded in robots.txt and allow CSS, JavaScript and images. Preview mode serves a `noindex` meta directive on pages and a `noindex` response header while allowing crawlers to read it. [Vercel response headers](https://vercel.com/docs/headers/response-headers) |
| Sitemap | The live sitemap contained one URL and a build-generated last-modified time. The new sitemap lists ten canonical routes. Dates are omitted because the repository has no maintained per-page content revision dates. |
| Structured data | The live graph had a Person, WebSite and a project list without stable project IDs. The new graph connects the Person, ProfilePage, WebSite and twelve CreativeWork nodes. |
| Semantics and accessibility | The page already had an H1 and major landmarks. The full name is now the accessible H1 text and appears visibly in the hero introduction, About and footer. Existing display typography is retained. Each case study has an H1, three content H2s and labeled navigation. All 12 homepage screenshots now have descriptive alt text. |
| Social sharing | The live site had a generated 1200 × 630 Open Graph card. The revised card uses the existing monogram and palette, and is explicitly configured for both Open Graph and Twitter/X. Native icon routes serve the existing SVG favicon and a new 180 × 180 Apple touch icon. |
| Rendering and performance | The previous hero and scroll sections started at zero opacity when scripting was enabled. The hero is immediately visible, and scroll reveals only apply once the observer finds content below the viewport. Removed persistent layer promotion, batched the scroll observer’s layout measurements, refined card image sizes, disabled automatic homepage prefetch from case studies, and retained responsive Next.js image optimization, lazy project images, self-hosted fonts and lazy Turnstile. The homepage hero is text. |
| Broken links | Showara’s configured live URL returned a Vercel deployment 404. Replaced the dead demo link with the verified public source in the detail view and case study. Also added the verified TimeBus and GENZ-AI source links and normalized the Cafe Parisienne demo redirect. |

## Project audit

All twelve projects retain their existing cards and in-place views. The project data includes a unique summary and description, project type and status, technology tags and screenshot alt text. The standalone pages add project purpose, features and implementation details supported by the existing portfolio and available project source. The three screenshot-only projects remain in the showcase.

| Project | What the portfolio covers | Link result |
| --- | --- | --- |
| TimeBus | Responsive booking frontend, route filtering, interactive seat maps, simulated checkout and tracking, and QR tickets | Demo 200 and verified GitHub source |
| The Entrance Cafe | Image slider and gallery, menu, hours, directions and click-to-call | Demo 200 |
| GENZ-AI | Streamed chat, web search, image generation, attachments and voice in a Next.js frontend | Demo 200 and verified GitHub source |
| Showara | TMDB listings, cinema showtimes, seat holds, Google sign-in and booking history | Former demo 404 and verified GitHub source |
| Cafe Parisienne | Battersea cafe concept with an awning-style layout, menu and ordering calls to action | Demo 200 after redirect |
| PowerOn | WordPress and Elementor gym website with training programs, membership tiers and consultation | Repeated connection timeouts during the audit. Existing URL retained pending a hosting check. |
| H2O Tattoo Studio | Editorial tattoo showcase with studio information and appointment booking | Demo 200 |
| Rare Moments Photography | Studio photo gallery, services, contact channels and session booking | Demo 200 |
| Bangalore Smiles Dental Care | Clinic services, patient information, smile gallery and consultation enquiries | Demo 200 |
| Gridform Studio | Modular WordPress studio site and responsive typography | Screenshot and in-place details |
| Grafic | WordPress agency site with custom Elementor layouts and organized service content | Screenshot and in-place details |
| Magnifico | Responsive SaaS concept for project management and collaboration | Screenshot and in-place details |

The GitHub profile returned HTTP 200. LinkedIn returned HTTP 999 to automated requests, so the repository-supplied profile URL needs a signed-in or normal-browser check. The existing Gmail compose links redirect signed-out visitors to Google sign-in. The résumé PDF returned 200. The contact form, client validation, project filters, deep links, previous and next controls, keyboard navigation and existing site sections were kept.

## Final metadata and structured data

- **Homepage title** `Murali Kumar R (R Murali Kumar) | Web & WordPress Developer`
- **Homepage description** Explore Murali Kumar R's official portfolio. Web and WordPress Developer skilled in Next.js, React, TypeScript and Elementor. Discover projects and skills.
- **Metadata base** `https://rmuralikumar.vercel.app/`. The homepage canonical resolves to this address. Next.js can serialize the root origin without the final slash, which resolves to the same root URL.
- **Author and application** Murali Kumar R and Murali Kumar R Portfolio.
- **Social cards** Absolute image URLs, image dimensions and alt text for Open Graph. Twitter/X uses `summary_large_image` with an absolute image URL and alt text. The homepage uses the portfolio card and case studies use their own screenshots.
- **Person** `/#person` includes the two names, visible introduction, verified roles and technologies, the existing GitHub and LinkedIn URLs and the college already shown on the site. The brand monogram is decorative. There is no portrait in the portfolio assets.
- **ProfilePage and WebSite** `/#profile` has the Person as its `mainEntity` and belongs to `/#website`. The website identifies the Person as its publisher.
- **CreativeWork** Each project has a stable absolute ID. The homepage links to all 12 works in its graph. Each case study identifies its project as the main entity of the page and uses the same project ID as the homepage.
- **Verification** Next.js emits the Google verification meta tag when `GOOGLE_SITE_VERIFICATION` is set. `.env.example` leaves it blank.

## Branded queries

Track these queries in Search Console after indexing. Use the name and roles where they naturally describe the portfolio or its work.

- Murali Kumar R, R Murali Kumar, Murali Kumar, rmuralikumar
- Murali Kumar R Portfolio, R Murali Kumar Portfolio
- Murali Kumar Web Developer, Murali Kumar WordPress Developer, Murali Kumar Frontend Developer
- Murali Kumar React Developer, Murali Kumar Next.js Developer

## Measured results

| Mobile Lighthouse | Performance | SEO | Accessibility | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Live homepage before implementation | 95 | 100 | — | 2.7 s | 0.00 | 120 ms |
| Final local production homepage | 95 | 100 | 100 | 2.9 s | 0.00 | 44 ms |
| Final local production TimeBus case study | 96 | 100 | 100 | 2.8 s | 0.00 | 43 ms |

These are single mobile lab runs on different origins. Rerun on the Vercel production domain after deployment before attributing changes in timing to the implementation. Both local runs remained above the 2.5 s LCP target. Both local performance scores reached 90. CLS met the 0.1 lab target. Field LCP, field CLS and INP were not measured. TBT describes lab main-thread blocking.

The live and final local homepages both contained 12 project cards in their initial HTML. The number of canonical indexable URLs in the sitemap rose from 1 to 10. The uncompressed HTML grew from 140,523 to 143,353 bytes alongside the new metadata, links and structured data. The homepage share image served a 95,432-byte PNG at 1200 × 630. The Apple touch icon served a 2,164-byte PNG at 180 × 180.

## Validation

| Check | Result |
| --- | --- |
| Production build | `npm run build` passed. Next.js prerendered the homepage, all nine case studies, icons, Open Graph image, robots and sitemap. |
| Lint and TypeScript | `npm run lint` and `npm run typecheck -- --incremental false` passed. |
| Generated HTML and HTTP | Checked the raw homepage and all case studies in Chromium with JavaScript disabled. Verified headings, screenshot alt text, absolute canonicals, unique titles and descriptions, Open Graph, Twitter/X, all project image URLs and internal navigation. Robots and valid sitemap XML returned 200. Missing pages and invalid slugs returned 404. Canonical local pages had no `noindex` header or tag. |
| Schema.org | The emitted homepage and all nine case-study graphs passed type, property, range and ID checks against the Schema.org vocabulary. Official Schema Markup Validator returned zero errors and zero warnings for the homepage and TimeBus. |
| Preview protection and verification | An isolated local server running in preview mode returned `X-Robots-Tag: noindex` for the homepage, TimeBus, robots and sitemap. The pages emitted `noindex, follow` and the verification tag with a local test value. A real preview-domain check is pending deployment. |
| Project and navigation behavior | Chromium verified all cards, category filters, in-place project opening, legacy deep links, previous and next, Escape, browser Back, focus restoration and access to standalone case studies. |
| Mobile and visual review | Checked the homepage and longest case-study title at 375, 480, 768, 1024, 1280 and 1440 px without horizontal overflow. Tested the mobile drawer and keyboard focus, confirmed the case-study back link clears the fixed header and verified scroll reveal with motion enabled. Visually reviewed desktop, mobile and the rendered share card. |
| Contact | Client-side invalid-field focus and the API’s validation response for missing human verification passed. Live Turnstile and SMTP delivery remain integration checks. |
| Live and external links | The public homepage, robots, sitemap, share image and PDF returned 200. The live missing route returned 404. External demo and profile results are in the project audit above. |

## Files created and modified

- **Metadata and indexing** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts`, `next.config.ts`, `.env.example`.
- **Social and structured data** `src/app/opengraph-image.tsx`, `src/app/apple-icon.tsx`, `src/lib/structured-data.ts`, `src/components/seo/JsonLd.tsx`.
- **Project data and pages** `src/data/projects.ts`, `src/data/project-case-studies.ts`, `src/app/projects/[slug]/page.tsx`, `src/components/sections/Projects.tsx`, `src/components/projects/ProjectShowcase.tsx`, `src/components/projects/ProjectDetail.tsx`, `src/components/projects/ProjectOverview.tsx`, `src/components/projects/ProjectFrame.tsx`.
- **Branding, navigation and rendering** `src/data/site.ts`, `src/components/sections/Hero.tsx`, `src/components/sections/About.tsx`, `src/components/layout/SiteHeader.tsx`, `src/components/layout/SiteFooter.tsx`, `src/components/layout/RevealOnScroll.tsx`, `src/app/globals.css`.
- **Documentation** `README.md` and this report.

## Google Search Console setup

1. Sign in to Search Console, choose **Add property**, select **URL prefix**, and enter `https://rmuralikumar.vercel.app/`. [Add a property](https://support.google.com/webmasters/answer/34592)
2. Choose **HTML tag**. Copy only the value of the tag’s `content` attribute into the Vercel **Production** environment variable `GOOGLE_SITE_VERIFICATION`. Redeploy production to put the value into the homepage HTML, confirm it appears in the page source, then click **Verify** in Search Console. Leave the tag in place so ownership can be rechecked. [Verify ownership](https://support.google.com/webmasters/answer/9008080)
3. In **Indexing → Sitemaps**, enter `sitemap.xml` or `https://rmuralikumar.vercel.app/sitemap.xml`, depending on the property prefix shown. Click **Submit** and check for **Success**. [Sitemaps report](https://support.google.com/webmasters/answer/7451001)
4. Open **URL Inspection** for the homepage, select **Test live URL**, review the page fetch and indexing directives, then select **Request indexing**. Repeat for priority case studies such as TimeBus, GENZ-AI and Showara. Use the sitemap for discovery of the other pages. [URL Inspection tool](https://support.google.com/webmasters/answer/9012289)
5. Monitor Page indexing for the Google-selected canonical and Performance for impressions, clicks and position on the branded queries. Use Core Web Vitals for field results when enough traffic is available. [Core Web Vitals](https://web.dev/articles/vitals)

## Off-page authority

- Add the canonical portfolio URL to the existing GitHub profile’s **Website** field. Add a short first-person introduction to the GitHub profile README with the full name, role and links to representative work.
- Add the portfolio to LinkedIn **Contact info → Website** and optionally **Featured**. Use Murali Kumar R consistently across profile display names, with R Murali Kumar in a natural alternate-name context where useful.
- Add a single contextual case-study link to the genuine project READMEs for TimeBus, GENZ-AI and Showara. Use links that explain the project or the frontend work for people reading the repository.
- Link to the portfolio from developer community profiles where Murali already participates and use the same name and URL. Build references through real contributions and project discussions.

No external profiles or repositories were edited as part of this audit. Search rankings depend on Google’s indexing and on competing results.

## Deployment checklist and remaining checks

- Deploy through the Vercel production branch with the production domain assigned. Enable Vercel system environment variables and preserve the existing SMTP and Turnstile configuration.
- Request the homepage, all sitemap URLs, OG image and Apple icon from the public production domain. Confirm 200 responses, a single self-canonical on each indexable page, and no production `noindex` header or tag. Confirm an arbitrary missing route returns 404.
- Check the preview URL separately for `X-Robots-Tag: noindex`. Keep it out of Search Console and use Vercel Deployment Protection if restricted access is desired.
- Submit the verified sitemap, request indexing, and validate the deployed homepage in [Google’s Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/).
- Recheck the PowerOn demo from the hosting account or a separate connection and update the portfolio with a working URL if available. Verify the LinkedIn profile in a normal browser.
- Confirm successful Turnstile and SMTP delivery with one authorized test submission on production. Compare mobile Lighthouse and Search Console field metrics after rollout. Check social card previews on the platforms used to share the portfolio.
