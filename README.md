# Beacon — Consent-based Location Share

Consent-based location sharing between your own devices or trusted friends,
built with Next.js 14, Tailwind CSS, and Upstash Redis. Themed with radar aesthetics and deploy-ready for Vercel.

**Important Security & Ethics Note:** This application only works ethically when every person who opens a link explicitly agrees to share their location. The `/share/<id>` page always displays the target label before asking for permission — never hide or tamper with this consent flow.

## Theme & Design ("Beacon")
- **Palette**: Ink navy background (`#0B1220`), panel backgrounds (`#121B2E`), hairline borders (`#1E293F`), fog white (`#E9EDF5`), muted steel blue (`#8793AA`), amber beacon accent (`#F5A623`), teal signal accent (`#38D9C9`), and coral error (`#FF6B6B`).
- **Typography**: Google Fonts pairing display serif (`Fraunces` italic) with sans-serif (`Inter`) and monospace (`JetBrains Mono`) for GPS coordinates.
- **Radar Aesthetics**: Subtle dot-grid pattern with reusable concentric animated `BeaconPulse` indicators.
- **Mobile Optimized**: Mobile viewport meta tag and large touch targets for small screens.

> **Note on Mobile Testing:** Browser Geolocation APIs (`navigator.geolocation`) require a secure context (**HTTPS** or **localhost**). When testing on a mobile device over a local Wi-Fi IP (e.g. `http://192.168.x.x:3000`), modern mobile browsers will block location access. Deploy the app to Vercel (HTTPS) to test location sharing from mobile phones.

## How It Works

1. Log in to `/dashboard` with your master password.
2. Create a link with a label (e.g., "My 2nd Phone", "Alex").
3. Send the generated `/share/<id>` link to the target device or person.
4. When opened, the page displays who the location is shared with and requests browser geolocation access. No data is sent without explicit user consent.
5. The target's latest GPS position appears on your dashboard in monospace format with a live signal pulse indicator and a Google Maps link.

Only the most recent location per link is stored — there is no continuous or background tracking.

## 1. Install Dependencies

```bash
npm install
```

## 2. Environment Variables

Create `.env.local` based on `.env.example`:

```env
UPSTASH_REDIS_REST_URL=https://your-upstash-db.upstash.io
UPSTASH_REDIS_REST_TOKEN=your-upstash-token
ADMIN_PASSWORD=your-secure-password
```

## 3. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000/login`, log in with your `ADMIN_PASSWORD`, and create your first link from `/dashboard`.

## 4. Deploy to Vercel

```bash
vercel
```

Make sure to configure `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and `ADMIN_PASSWORD` under **Project Settings → Environment Variables**.
