# Atharv Kumar Verma — Data Analyst Portfolio

A responsive, single-page portfolio focused on SQL, Power BI, Python, and Excel. Built with React, Vite, Tailwind CSS, and restrained Framer Motion reveals. Fonts are served locally; the site has no runtime API or third-party font requests.

## Run locally

Use a current Node.js release supported by Vite, then run:

```sh
npm ci
npm run dev
```

Vite prints the local development URL. To serve a production build:

```sh
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static host. Configure the Vite base path before building if publishing beneath a subdirectory; update root-relative social metadata to the final public URL when a domain is chosen. No hosting provider or deployment configuration is assumed.

## Content and design

- Hero, sales project measures, and CSS data graphics introduce the analytics focus.
- Native expandable case studies feature Executive Sales Dashboard, HR Analytics Dashboard, and Online Bookstore Analysis, with verified GitHub and report/query links. BookScan AI is explicitly presented as a team project with a tester contribution.
- Skills describe capabilities rather than arbitrary proficiency percentages.
- The journey distinguishes training, internship experience, a job simulation, and education.
- [CineFlow](https://cineflow-green-psi.vercel.app/) and [Prism](https://gallery-app-kohl-delta.vercel.app/) show desktop and mobile screenshots captured from the live demos. Each screenshot opens at full size. Prism shows its light theme on desktop and dark theme on mobile. CineFlow's public demo saves watchlists in the browser. Its [full project](https://github.com/gitatharv2003/cineflow) also includes an Express API and MongoDB.
- Contact uses email, telephone, and LinkedIn links; there is no inactive contact form.

Project content and figures live in `src/data/projects.js`. The analytics projects were checked against their published GitHub READMEs, artifacts, and SQL scripts on 31 December 2026. Headline sales totals are rounded for display; the comparison bars use the documented totals. Sales category findings use gross profit, matching the report's underlying measure.

Sales and HR previews are the original, unchanged `Dashboard.png` files from their respective repositories, stored locally in `src/assets/analytics/`. Each opens at full size, with separate source and Power BI file links. These are static report previews; interactive filters are available in the Power BI files. The SQL relationship diagram remains a conceptual summary, with links to the actual schema repository and 20-query script. The SQL imports require matching CSV inputs, which are not present in the reviewed public file tree.

Sources:

- [Executive Sales Dashboard](https://github.com/gitatharv2003/Executive-Sales-Dashboard-Power-BI)
- [HR Analytics Dashboard](https://github.com/gitatharv2003/HR-Analytics-Power-BI)
- [Online Bookstore SQL Analysis](https://github.com/gitatharv2003/Online-Bookstore-SQL-Analysis)

Figures describe project datasets and reports. No business improvement, currency code, complete time series, SQL result, or live analytics embed is invented.

The downloadable resume is `public/resume.pdf`, copied unchanged from the supplied document. The website uses the selected `gitatharv2003` main profile; the unchanged resume retains the account printed in its original content.

The visual system is in `src/index.css`: neutral charcoal, off-white typography, open layouts, and a restrained lime accent. The dashboard-led hero uses one quiet surface, with open project rows, grouped capabilities, a frameless timeline, and a dark closing section. Inter and Manrope are provided by local Fontsource packages. Font license notices are included in `public/fonts/`. Original project screenshots remain as editing sources; the application loads their optimized WebP versions.

Motion uses short transform/opacity reveals and a consistent easing curve. The mobile navigation animates outside document flow, with closed links marked inert and hidden from assistive technology. Native case studies progressively enhance their open/close transitions through CSS feature queries; browsers without the required size/discrete transition features retain native disclosure behavior. Reduced-motion preferences disable both CSS and Framer Motion transitions.

## Quality checks

```sh
npm run lint
npm run test:e2e
npm run check:budget
```

The browser checks use the installed Playwright Chromium browser. On a fresh machine, install it once with `npx playwright install chromium`.

`test:e2e` builds the application and starts its own production preview on port 4174. It covers mobile touch navigation and Escape behavior, section anchors and keyboard skip navigation, native case-study disclosures, PDF integrity and download, expanded layouts at 320/390/768/1440 px, reduced motion, operation without WebGL, project links, and automated WCAG A/AA checks with axe. Motion regressions cover inert navigation links during closure, rapid toggles, desktop resizing, disclosure reversal and content clipping, immediate reduced-motion interactions, and the hero settling after its entrance. Browser and preview processes close after the checks.

`check:budget` builds and checks JavaScript below 200 KB gzip, initial transfer below 750 KB at mobile and desktop sizes, and the absence of third-party runtime requests. Its preview uses port 4175. Both budgets exclude a user-initiated resume download. Automated accessibility checks complement keyboard and visual inspection; they do not establish complete conformance.

Social sharing metadata uses the lightweight `public/social-preview.png`; its editable vector source is `public/social-preview.svg`.
