# Acadia Drywall

A React + TypeScript marketing site, built with Vite and prerendered to static HTML. Designed for Netlify hosting and Netlify Forms. No application server, database, paid UI service or external font requests.

## Local development

Requires Node.js 22.12+ (or a current supported newer release).

```sh
npm ci
npm run dev
```

For the complete prerendered version, including SEO and native form HTML:

```sh
npm run build
npm run preview
```

The build writes `dist/`. Deploy that directory; do not publish the source directory. `npm run build` type-checks, builds, and generates the homepage, estimate page, privacy page, thank-you page, 404 page, sitemap and robots.txt.

## Netlify setup

1. Connect this repository to the **client-owned** Netlify account. The included `netlify.toml` supplies the build command and publish directory.
2. Enable form detection in Netlify's Forms settings and deploy. The built `/estimate/` page contains a real `project-inquiry` form with `data-netlify="true"`, named fields, a form-name input and a honeypot. A second hidden form is unnecessary because the actual form is prerendered.
3. Confirm that **project-inquiry** appears in Forms. Configure a submission email notification to the owner's real inbox. Where required, the recipient must accept Netlify's confirmation email or be an active team member. Do not assume notifications are configured by the source code.
4. Submit an authorized test inquiry on the deployed site. Verify all three: the thank-you page, an entry in Netlify Forms, and actual receipt in the owner's inbox (including reply-to behavior). The submitter's `email` field supplies the reply-to value. Check spam folders. No live inquiries were submitted during development.
5. Set `acadiadrywall.ca` as the primary custom domain, configure DNS and HTTPS, and redirect `www` to the primary domain. Preserve existing MX/TXT email records and any other required DNS records. Avoid replacing nameservers without an inventory.
6. Review the Netlify account's current Forms usage/limits and notifications. File uploads, customer auto-reply emails and custom backend integrations are deliberately absent.

Form POSTs use URL-encoded data. An unsuccessful response keeps the user's inputs, announces the error and offers a phone fallback. The page redirects to `/thank-you/` only after a successful response. In Vite development, submission shows the error state rather than pretending a lead was delivered. Normal HTML submission also works without JavaScript when hosted on Netlify.

## Content and business facts

- `src/content.ts`: phone, production URL, services, client records, project records, optional confirmed service area.
- `src/models.ts`: public `Client`, `Project`, and `ImageAsset` contracts for future CMS integration.
- `src/App.tsx`: focused landing page, dedicated estimate page, expandable service details, contact and footer.
- `src/components/Clients.tsx`: data-driven eight-company client wall, with uploaded-logo support and wordmark fallbacks.
- `src/components/Portfolio.tsx`: three featured work examples, optional photo archive, keyboard-accessible lightbox and multiple photos per project.
- `src/components/EstimateForm.tsx`: four required inquiry fields; phone, company, project type and timeline stay optional inside an expandable area.
- `src/styles.css`: brand palette, typography, layout and responsive styles.
- `scripts/prerender.tsx`: page metadata, canonical URLs, social metadata, business/service structured data, sitemap.
- `public/images`: optimized real portfolio photos, social image and locally hosted client logos.

The production URL is `https://acadiadrywall.ca`. Change `business.url` and the domain redirects if the final domain changes. Add a verified service region to `business.serviceArea` to include it in structured data, then update visible copy, page title and description consistently.

Current coverage is **Newmarket, Ontario**, confirmed by the user. `business.serviceArea` supplies the hero location, concise company introduction, service-area detail, search title/description and structured data. Update this value when the actual coverage expands. The header's clickable phone number is visible on mobile, tablet and desktop.

### Design and V2 content integration

The primary journey is **homepage → `/estimate/` → `/thank-you/`**. The opening screen has a short introduction and one prominent estimate action. Past clients, three selected work photos and a concise company introduction support that decision below. Remaining photos and service details are optional native disclosures. There is no section menu, category filter or inline homepage form. Every estimate action opens the same dedicated four-field inquiry page; optional business details stay collapsed.

The layout uses a 1000px maximum width, modest headings and generous spacing. The three featured photos stay in one row, with a responsive image viewer for closer inspection. The viewer and remaining photo archive group projects as Residential, Commercial, then Industrial, preserving each category's record order. Featured cards open their matching project within that grouped sequence. The mobile floating estimate action appears after the opening button leaves view and disappears while the final estimate section is visible. The phone number remains visible in the header at every screen size.

There are no entrance animations, scroll choreography or animated decorative elements. Buttons have gentle colour, shadow and position feedback; the form shows a spinner only while submitting. Native links connect the landing page and intake without JavaScript, and the disclosures remain usable. Reduced-motion preferences are respected. Backgrounds, fonts and imagery remain local assets.

V2 is **not implemented**. Content is prepared for it: client and project components receive record arrays, filter by `published`, and sort by `order`. Clients accept a `logo` image or a name fallback, plus an optional verified `website` for their own site or company profile. Projects have stable IDs, a category, descriptive text, a cover image and an `images` array. Image records carry their own URL, alt text and dimensions rather than requiring a local filename convention in the UI. A future CMS adapter can supply these records without changing either layout. Arbitrary numbers of clients/projects are supported; the first three portfolio records are featured and the rest appear in the optional archive. Keep CMS content in prerendered build output when integrating publishing so the existing SEO and no-JavaScript behavior remain intact. If the CMS serves images from another origin, explicitly allow that origin in `netlify.toml`'s content security policy, or copy those images into the build; the current policy intentionally permits local assets only.

### Facts to confirm before production launch

The site avoids invented reviews, ratings, city coverage, insurance/bonding assertions, project values, turnaround guarantees and project names. It uses the original website's services, phone and client relationships.

- **Service area / local SEO:** Newmarket, Ontario is confirmed and included in the site. A street address, wider service radius and Google Business Profile details have not been provided. Expand coverage only when confirmed; no GTA-wide claim is published. Add only genuine city/service pages with distinct content if later warranted.
- **Lead inbox:** configure the actual recipient in Netlify and verify delivery before launch.
- **Services / capabilities:** confirm current services, commercial tender process and availability. Copy asks customers to request prequalification information; it does not claim the company has particular credentials.
- **Social proof:** past-client names and logos reproduce relationships already stated on the original site. Logo artwork is sourced below. Confirm continuing permission/accuracy. Obtain attributed testimonials or a verified Google Business Profile; no fake reviews or aggregate-rating schema were added.
- **Experience:** the old site states 25 years. Confirm a current experience statement before publishing a year count or founding date; the current introduction avoids both.
- **Privacy:** approve the inquiry-handling notice and actual retention practice. This site includes no marketing trackers, advertising cookies or newsletter signup.
- **Photography:** confirm publishing rights and obtain higher-resolution originals. The 18 recovered images are only 600 × 450. They are suitable portfolio source material but limit large-screen photographic sharpness.

These content gaps do not prevent reviewing the complete site locally. They should be resolved before representing the site as launch-ready.

## Asset provenance

Reviewed December 9, 2026:

- Official site: https://acadiadrywall.ca/
- Services image: https://acadiadrywall.ca/img/services.jpg
- Client-history banner: https://acadiadrywall.ca/img/banner-bg.jpg
- Original logo: https://acadiadrywall.ca/img/logo.png
- Project photos: `/img/residential/1.jpg` through `5.jpg`, `/img/commercial/1.jpg` through `9.jpg`, `/img/industrial/1.jpg` through `4.jpg` on the original domain. All 18 returned HTTP 200 during review.

Project titles are editorial descriptions of the visible work, not claims about named clients or locations. Categories are retained from the original site's gallery. The site contains no AI-generated or stock project photos. The supplied logo is stored unchanged at `public/images/acadialogo.png` and used in the header, footer, favicon and business structured data. The header/footer SVG viewport fits the mark's visible bounds without modifying the original PNG.

The prepared assets are included source assets and need not be regenerated for normal builds. To regenerate them, `npm run assets` uses `ACADIA_ASSET_SOURCE`, or the OS temporary directory's `acadia-site-review` folder, and downloads missing gallery photos from the original site. The supplied logo remains a checked-in asset and is not regenerated.

### Client logo sources

Researched December 10, 2026. All eight client records now use actual image assets in `public/images/clients/`. They retain accessible company names and fixed image dimensions. Logos display in their original colours without CSS filters or blending. SVGs are self-contained and contain no scripts or remote image dependencies. Raster artwork is encoded as lossless WebP without enlarging it. No logo is generated or redrawn. Future CMS logo uploads use the existing `Client.logo` contract.

| Client / local file | Artwork source | Matching notes |
| --- | --- | --- |
| ServiceMaster Restore / `servicemaster.webp` | [Official Canadian site](https://servicemasterrestore.ca/) — [/images/assets/logo_restore.webp](https://servicemasterrestore.ca/images/assets/logo_restore.webp) | Current Canadian Restore identity; original banner establishes the historical client relationship. |
| Living Realty / `living.webp` | [Official Living Realty news site](https://news.livingrealtykw.com/) — [logo image referenced in its business structured data](https://news.livingrealtykw.com/wp-content/uploads/2023/09/Logo-LivingRealty40black.png) | The red framed LIVING mark matches the original banner. The official source includes its 40+ years lockup. |
| Meridian Construction / `meridian.webp` | [Ontario company's own LinkedIn profile](https://ca.linkedin.com/company/meridian-construction-inc-) | Profile identifies the Etobicoke company and `meridianconstruction.ca`. The MCI mark matches the original banner; unrelated Meridian firms were excluded. This is a low-resolution profile logo. |
| DEL Property Management / `del.svg` | [Official site](https://www.delpropertymanagement.com/) — [/footer-logo.svg](https://www.delpropertymanagement.com/footer-logo.svg) | Full company-name lockup; matches the DEL identity in the original banner. |
| Antham Construction Group / `antham.webp` | [Official site](https://anthamgroup.com/) — [header logo](https://anthamgroup.com/wp-content/uploads/2019/05/Antham-Logo.png) | Matching mountain/triangle mark and company name. |
| Ashbury / `ashbury.webp` | [Acadia's original client-history banner](https://acadiadrywall.ca/img/banner-bg.jpg) | Exact historical artwork, cropped at x1118/y350, 224×82 from the 1800×650 banner. A clean standalone official source could not be verified; no unrelated Ashbury logo was substituted. |
| Symposium Café / `symposium.svg` | [Official site](https://symposiumcafe.com/) — [/images/logo-black.svg](https://symposiumcafe.com/images/logo-black.svg), linked by its [franchise page](https://symposiumcafe.com/franchise-opportunities/location-for-sale-ottawa) | Official black version avoids white-on-white text and a dated anniversary graphic. |
| Cairn Control Systems / `cairn.webp` | [Acadia's original client-history banner](https://acadiadrywall.ca/img/banner-bg.jpg) | Exact historical artwork, cropped at x1363/y342, 252×92. Linked to [Cairn's own company profile](https://ca.linkedin.com/company/cairn-control-systems-inc.). [Liberty's August 2022 notice](https://libertysecurity.ca/wp-content/uploads/2022/08/20220822_Customer-Welcome-Letter_RMR_Email.pdf) reports an acquisition and account servicing transfer; it does not establish that Cairn was simply renamed Liberty or that Acadia worked for Liberty. |

The two banner crops retain their source background and light texture. Higher-resolution standalone originals for Ashbury, Cairn and Meridian would improve those three assets.

Client links were checked December 11, 2026. Seven logos link to verified company destinations in a new tab, with a small hover/focus enlargement, screen-reader labels and reduced-motion support. No explanatory captions appear below the logos. Ashbury stays unlinked because no matching website or company profile has been verified. Living Realty uses its working official news site because its main brokerage domain refused connections during review. Meridian and Cairn use their own LinkedIn company profiles. Other destinations are the official websites listed in the source table. These are ordinary outbound links, not backlinks to Acadia.

Fonts: Manrope and DM Sans, self-hosted via Fontsource; respective license files are in the installed packages. Icons: Lucide (ISC license).

## Verification

```sh
npm run build
npx playwright install chromium
npm test
```

Tests exercise desktop and mobile layouts, initial-HTML SEO/form discovery, the single estimate journey, optional photo inspection and keyboard focus restoration, form failure/retry/success with intercepted requests, expandable services, immediate CTA visibility, the mobile follow-up action, no-JavaScript intake navigation, and automated WCAG A/AA accessibility checks. Intercepted form tests do **not** prove live email delivery. Run the deployed-site test above for that.

There is no blanket SPA rewrite: real generated routes and Netlify's `404.html` retain proper not-found HTTP behavior. Static HTML is readable with JavaScript disabled; gallery enlargement and AJAX form handling enhance it when JavaScript runs. The estimate and thank-you pages use `noindex, follow`; the homepage remains the primary search landing page.

Security headers and hashed asset caching are configured in `netlify.toml`. Verify headers and canonical redirects on the deployed host. Submit the sitemap to the client's Google Search Console after domain verification; connect their real Google Business Profile if available. Rankings, conversion lifts and awards are not guaranteed by a build.
