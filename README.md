# AeroSun Energy

> **Hybrid solar wind energy systems in India — built for rooftops, roads, parks, and industry.**

Live site: [aerosunenergy.in](https://aerosunenergy.in)

---

## Overview

AeroSun Energy is a marketing and information website for a hybrid solar-wind energy company serving customers across India. The site showcases AeroSun's technology, deployment use-cases, and wind turbine product range, guiding visitors from discovery through to an enquiry.

Key highlights communicated on the site:

- **24/7 power generation** — solar and wind working in tandem, day and night
- **Up to 80% reduction** in electricity bills
- **4–6 year typical ROI** window
- **Smart IoT monitoring** — real-time dashboard for generation, consumption, and savings
- **Multi-site deployment** — residential rooftops, public parks, roads & highways, and commercial/industrial land

---

## Tech Stack

| Layer       | Technology                                                                                                                                   |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework   | [Next.js 16](https://nextjs.org/)                                                                                                            |
| UI library  | [React 19](https://react.dev/)                                                                                                               |
| Language    | TypeScript 6                                                                                                                                 |
| Styling     | [Tailwind CSS 4](https://tailwindcss.com/)                                                                                                   |
| Animations  | [Framer Motion 12](https://www.framer.com/motion/)                                                                                           |
| 3D graphics | [React Three Fiber 9](https://docs.pmnd.rs/react-three-fiber) + [Drei 10](https://github.com/pmndrs/drei) + [Three.js](https://threejs.org/) |
| Icons       | [Lucide React](https://lucide.dev/)                                                                                                          |
| Utilities   | clsx, tailwind-merge                                                                                                                         |
| Analytics   | Google Tag Manager                                                                                                                           |
| SEO tooling | IndexNow (auto-submitted on build)                                                                                                           |

---

## Project Structure

```
AeroSunEnergy/
├── app/
│   ├── components/         # All page sections and shared UI components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Features.tsx
│   │   ├── SavoniusRotor.tsx   # Interactive 3D Savonius rotor (Three.js)
│   │   ├── UseCases.tsx
│   │   ├── Benefits.tsx
│   │   ├── Services.tsx
│   │   ├── WindGenerators.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── CTASection.tsx
│   │   ├── Footer.tsx
│   │   ├── JsonLd.tsx          # Structured data for SEO
│   │   ├── Card.tsx            # Reusable card component
│   │   └── logo.tsx
│   ├── lib/
│   │   └── utils/
│   ├── globals.css
│   ├── layout.tsx          # Root layout with metadata, GTM, dark-mode script
│   └── page.tsx            # Home page
├── public/
│   ├── images/             # Hero, section, and product images
│   ├── sitemap.xml
│   └── robots.txt
├── scripts/
│   └── submit-indexnow.js  # Post-build IndexNow submission
├── next.config.ts          # Static export configuration
├── tailwind.config.ts
└── tsconfig.json
```

---

## Page Sections

| Section             | Description                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Hero**            | Headline, proof-points, key stats (24/7 availability, 4–6 yr ROI, IoT app, multi-site)                            |
| **About**           | Company background and mission                                                                                    |
| **How It Works**    | Five-step process: Site Assessment → Custom Design → Installation → Smart Monitoring → Continuous Power           |
| **Features**        | 24/7 generation, smart grid integration, low maintenance, scalable installation, eco-friendly, efficient land use |
| **Savonius Rotor**  | Interactive 3D animated Savonius turbine built with React Three Fiber                                             |
| **Use Cases**       | Roads & highways, public parks, residential rooftops, commercial & industrial land                                |
| **Benefits**        | Financial and environmental advantages                                                                            |
| **Services**        | Cost savings, zero-emission power, IoT monitoring, low maintenance, space efficiency                              |
| **Wind Generators** | H-Darrieus VAWT, Helical Flower Turbine, Savonius VAWT, Rooftop Smart VAWT                                        |
| **Why Choose Us**   | Certified team, smart systems, fully scalable, 24/7 support                                                       |
| **CTA Section**     | Contact / free quote call-to-action                                                                               |
| **Footer**          | Navigation, legal, contact links                                                                                  |

---

## Wind Turbine Products

| Model                  | Type          | Capacity      | Best For                              |
| ---------------------- | ------------- | ------------- | ------------------------------------- |
| H-Darrieus Turbine     | H-VAWT        | 1 kW – 200 kW | Urban corridors & mid-wind sites      |
| Helical Flower Turbine | Flower VAWT   | 0.5 – 50 kW   | Urban rooftops & quiet environments   |
| Savonius VAWT          | Low-Wind VAWT | 0.3 – 30 kW   | Low wind speed & off-grid sites       |
| Rooftop Smart VAWT     | Rooftop       | Compact       | Homes, apartments & terrace retrofits |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 22.19 or later
- npm (bundled with Node.js)

### Install dependencies

```bash
npm ci
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Clear the build cache

If you encounter stale build output, clear the Next.js build cache and TypeScript build info with:

```bash
npm run clean:cache
```

### Build for production

```bash
npm run build
```

The production build runs as a Next.js server so authentication and form API routes can connect to MongoDB. The `prebuild` step loads `.env` and prints a `PRESENT` or `NOT PRESENT` status for each tracked Google, Bing, and MongoDB environment variable without displaying its value. Google tracking scripts still require cookie consent. The `postbuild` step submits the sitemap and the login, signup, warranty policy, terms and conditions, installation checklist, and customer agreement URLs via IndexNow and prints a Google index verification summary; external SEO check failures are reported but do not fail an otherwise successful build. IndexNow requires the key to be available at `https://aerosunenergy.in/<key>.txt` with the file contents exactly matching the key. Run `npm run google:index-check` to run the SEO checks in strict mode.

To enable the Google index verification step, set these environment variables before running the build:

```bash
_GOOGLE_CUSTOM_SEARCH_API_KEY=your_google_api_key
_GOOGLE_CUSTOM_SEARCH_CX=your_programmable_search_engine_id
```

GTM and Analytics IDs are read during the build for prerendered pages. Set the required IDs in the build environment (or `.env`) before `npm run build`; the prebuild report lists each recognized variable separately. After cookie consent, the app loads GTM with `afterInteractive` when a container ID is configured; direct Google tags are used only as a fallback when GTM is not configured. This avoids loading the same destinations through both methods.

The authenticated dashboard can also display GA4 website analytics for the previous 90 complete days. Enable the Google Analytics Data API for the service account's Google Cloud project, grant that service account Viewer access to the GA4 property, and set these server-side Cloud Run variables. Store the service-account JSON in Secret Manager; never use a `NEXT_PUBLIC_` variable for credentials.

```text
_GOOGLE_ANALYTICS_PROPERTY_ID=123456789
_GOOGLE_ANALYTICS_SERVICE_ACCOUNT_JSON={"client_email":"...","private_key":"..."}
```

The property ID is the numeric GA4 property ID (not the measurement ID). The dashboard retrieves active users, sessions, page views, engagement rate, and the top eight session source/medium values. Until both settings are configured with valid property access, the dashboard displays a setup message. The build configuration report checks whether these variables are present without printing their values.

You can also run the check directly:

```bash
npm run google:index-check
```

### Run the production server

```bash
npm run build
npm start
```

The Next.js server listens on the `PORT` environment variable (8080 by default), so it can run as a Cloud Run container.

### Configure MongoDB

Set these server-only variables on the Cloud Run service. The application connects through the MongoDB-compatible endpoint provided by Firestore; use the connection string and database ID from your Google Cloud configuration. Store the URI in Secret Manager.

Cloud Run service environment variables and secrets are available to the running service, not to the Cloud Build buildpack. Therefore, the `prebuild` report may show the database variables as `NOT PRESENT` during deployment; this is expected and does not mean they failed to reach the service. The API reads them when handling requests, so they do not need to be embedded in the build. Updating a service variable or secret creates a new Cloud Run revision.

```text
_MONGODB_URI=FIRESTORE_MONGODB_COMPATIBLE_CONNECTION_STRING
_MONGODB_DB=aerosunenergy-db
```

Use the exact connection string and authentication options shown for the Firestore MongoDB-compatible endpoint. Do not add `NEXT_PUBLIC_` to these server-only variables.

The collection rename is a one-time migration. Before the first deployment that uses the renamed collections, pause application writes and run the verified, resumable migration:

```bash
npm run db:migrate
```

The migration preserves document IDs and data while moving `auth_users` to `users`, `auth_sessions` to `sessions`, `solar_referrals` to `referrals`, and both `website_form_submissions` and `submissions` to `contact_submissions`. It also moves the energy-bill GridFS collections from `energy_savings_report_bills.files` / `.chunks` to `report_bills.files` / `.chunks`. It verifies each destination before removing any source collection and stops if it finds conflicting destination data. Deploy the application only after the migration completes successfully. Do not add `npm run db:migrate` to Cloud Build or routine deployments; once the collection migration has completed, later builds and Cloud Run revisions do not need to run it again. If the script is invoked again after the legacy collections have been removed, it detects that state and skips migration and index work. The application ensures its required indexes on first database connection. Any legacy PostgreSQL records still require a separate migration.

Contact form submissions are stored in `contact_submissions` with their form values in the `payload` document, including the solar need, state, town/city, monthly electricity-bill range, and optional financing interest alongside the customer's contact details.
Across form types (including referrals), a submission is rejected when any two of its normalized email, mobile number, and full name match an existing submission. Email matching is case-insensitive, mobile numbers are normalized, and names are compared case-insensitively with repeated whitespace collapsed. Account records are excluded. Newsletter submissions are rejected when their email already exists in the newsletter collection. The internal `submission_identity_keys` collection stores hashed identity-pair reservations under a unique index to prevent concurrent duplicates; existing submissions and legacy reservations are checked before a new key is reserved.

Form submissions and referrals are saved to the database and viewed from the dashboard. Automatic email notifications and dashboard email replies are disabled.

New accounts are created in the `users` collection with `approved: false` and `role: "monitor"`. They cannot sign in until an administrator or operator sets `approved: true` and chooses `role: "monitor"` or `"operator"` in Firestore. Only an admin can assign the `"admin"` role. Set `approved: false` to suspend sign-in. Admins can read and manage visible collections; operators can read visible collections, manage business records, and approve/assign monitor or operator roles; monitors are read-only. The local `npm run dev` dashboard preview uses the Admin view so review tools are visible, but remains read-only: API writes are rejected in local preview. The `sessions` collection is intentionally hidden from the dashboard. Credential and token fields are always redacted from dashboard output. Existing accounts without `approved: true` remain unapproved until reviewed.

### Lint

```bash
npm run lint
```

---

## Deployment

The app must run as a Next.js server for login, signup, dashboard, referral, and form-submission API routes; static-only hosting is no longer sufficient. Deploy the server to Cloud Run with its MongoDB connection configured. The public website remains available at [aerosunenergy.in](https://aerosunenergy.in).

---

## SEO & Analytics

- **Metadata** — full Open Graph, Twitter Card, and canonical URL configuration in `app/layout.tsx`
- **Structured data** — JSON-LD injected via `JsonLd.tsx` for rich search results
- **Sitemap & robots.txt** — located in `public/`
- **Bing Webmaster** — site verification via `msvalidate.01` meta tag
- **Google Tag Manager** — GTM container loaded in the root layout
- **Build configuration report** — `npm run build` reports whether Search Console, Google Analytics, and GTM variables are configured without printing their values; tracking scripts still require cookie consent
- **IndexNow** — URLs are submitted automatically after every production build

---

## License

See [LICENSE](LICENSE) for details.
