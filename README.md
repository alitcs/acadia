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

The build writes `dist/`. Deploy that directory; do not publish the source directory. `npm run build` type-checks, builds, and generates the homepage, privacy page, thank-you page, 404 page, sitemap and robots.txt.

## Netlify setup

1. Connect this repository to the **client-owned** Netlify account. The included `netlify.toml` supplies the build command and publish directory.
2. Enable form detection in Netlify's Forms settings and deploy. The built homepage contains a real `project-inquiry` form with `data-netlify="true"`, named fields, a form-name input and a honeypot. A second hidden form is unnecessary because the actual form is prerendered.
3. Confirm that **project-inquiry** appears in Forms. Configure a submission email notification to the owner's real inbox. Where required, the recipient must accept Netlify's confirmation email or be an active team member. Do not assume notifications are configured by the source code.
4. Submit an authorized test inquiry on the deployed site. Verify all three: the thank-you page, an entry in Netlify Forms, and actual receipt in the owner's inbox (including reply-to behavior). The submitter's `email` field supplies the reply-to value. Check spam folders. No live inquiries were submitted during development.
5. Set `acadiadrywall.ca` as the primary custom domain, configure DNS and HTTPS, and redirect `www` to the primary domain. Preserve existing MX/TXT email records and any other required DNS records. Avoid replacing nameservers without an inventory.
6. Review the Netlify account's current Forms usage/limits and notifications. File uploads, customer auto-reply emails and custom backend integrations are deliberately absent.

Form POSTs use URL-encoded data. An unsuccessful response keeps the user's inputs, announces the error and offers a phone fallback. The page redirects to `/thank-you/` only after a successful response. In Vite development, submission shows the error state rather than pretending a lead was delivered. Normal HTML submission also works without JavaScript when hosted on Netlify.

## Content and business facts

- `src/content.ts`: phone, production URL, services, project descriptions, FAQs, optional confirmed service area.
- `src/App.tsx`: page copy, client names, commercial capabilities and form.
- `src/styles.css`: brand palette, typography, layout and responsive styles.
- `scripts/prerender.tsx`: page metadata, canonical URLs, social metadata, business/service structured data, sitemap.
- `public/images`: optimized real portfolio photos and social image.

The production URL is `https://acadiadrywall.ca`. Change `business.url` and the domain redirects if the final domain changes. Add a verified service region to `business.serviceArea` to include it in structured data, then update visible copy, page title and description consistently.

### Facts to confirm before production launch

The site avoids invented reviews, ratings, city coverage, insurance/bonding assertions, project values, turnaround guarantees and project names. It uses the original website's services, phone, client relationships and construction-experience statement.

- **Service area / local SEO:** no specific coverage was verifiable from the official site. A 2021 construction notice lists an Aurora address for a company with the same name, but that does not establish this company's current address or service radius. No street address or GTA-wide claim was published. Obtain the actual home base and service radius. Replace the location-confirmation language and FAQ with useful, specific coverage. Add only genuine city/service pages with distinct content if later warranted.
- **Lead inbox:** configure the actual recipient in Netlify and verify delivery before launch.
- **Services / capabilities:** confirm current services, commercial tender process and availability. Copy asks customers to request prequalification information; it does not claim the company has particular credentials.
- **Social proof:** past-client names reproduce relationships already stated on the original site. Confirm continuing permission/accuracy. Obtain attributed testimonials or a verified Google Business Profile; no fake reviews or aggregate-rating schema were added.
- **Experience:** the old site states 25 years. This rebuild uses the conservative phrase “decades of Canadian construction experience,” not a guessed founding date or automatically incremented number.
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

Project titles are editorial descriptions of the visible work, not claims about named clients or locations. Categories are retained from the original site's gallery. The site contains no AI-generated or stock project photos. The refreshed logo is a code-native interpretation of the existing Acadia mark; the original is retained in the image assets.

The prepared assets are included source assets and need not be regenerated for normal builds. To regenerate them, `npm run assets` uses `ACADIA_ASSET_SOURCE`, or the OS temporary directory's `acadia-site-review` folder, and downloads missing gallery photos from the original site. Original `logo.png` must be present in that source folder.

Fonts: Manrope and DM Sans, self-hosted via Fontsource; respective license files are in the installed packages. Icons: Lucide (ISC license).

## Verification

```sh
npm run build
npx playwright install chromium
npm test
```

Tests exercise desktop and mobile layouts, initial-HTML SEO/form discovery, gallery filtering and keyboard focus restoration, form failure/retry/success with intercepted requests, FAQs and automated WCAG A/AA accessibility checks. Intercepted form tests do **not** prove live email delivery. Run the deployed-site test above for that.

There is no blanket SPA rewrite: real generated routes and Netlify's `404.html` retain proper not-found HTTP behavior. Static HTML is readable with JavaScript disabled; gallery enlargement/filtering and AJAX form handling enhance it when JavaScript runs.

Security headers and hashed asset caching are configured in `netlify.toml`. Verify headers and canonical redirects on the deployed host. Submit the sitemap to the client's Google Search Console after domain verification; connect their real Google Business Profile if available. Rankings, conversion lifts and awards are not guaranteed by a build.
