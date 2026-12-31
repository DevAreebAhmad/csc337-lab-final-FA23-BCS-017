# Campus Clinic Booking (CSC337 Lab Final)

Areeb Ahmad, FA23-BCS-017. Variant 3: Clinic slot (A) / Appointment (B), 409 = "Slot already taken".

Next.js 15 App Router, TypeScript, Tailwind, TanStack Query, NextAuth (Credentials), pino, Jest + RTL, Playwright.

The midterm REST contract (`/api/v1/...`) is implemented as in-memory Route Handlers in `app/api/v1` so the app runs on Vercel without MongoDB. The frontend reaches it through `API_BASE_URL` (environment variable, not committed).

## Run

```bash
npm install
cp .env.example .env.local
npm run build && npm start
npm test            # Jest + RTL component tests
npm run test:e2e    # Playwright e2e (needs `npx playwright install chromium`)
```

Test users: `student1 / pass1234`, `staff1 / pass1234`.

## Environment variables (set in Vercel project settings)

- `API_BASE_URL`, e.g. `https://<your-app>.vercel.app/api/v1`
- `NEXTAUTH_URL`, e.g. `https://<your-app>.vercel.app`
- `NEXTAUTH_SECRET`, any long random string

See `DECISIONS.md` for rendering strategies and `evidence/` for test and log output.
