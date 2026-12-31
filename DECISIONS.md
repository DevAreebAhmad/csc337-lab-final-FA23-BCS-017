# Rendering decisions

Variant 3 (from midterm): A = Clinic slot, B = Appointment, 409 rule = "Slot already taken".

| Page | Strategy | Reason |
|---|---|---|
| `/` | SSG (`dynamic = "force-static"`) | Landing page content never changes and needs no data, so it is built once at build time and served from the CDN. |
| `/resources` | SSR, dynamic, not cached (`dynamic = "force-dynamic"`, `cache: "no-store"`) | Output depends on the `q` and `page` query string and availability changes often, so it is rendered fresh on every request. |
| `/resources/[id]` | ISR (`revalidate = 60`) | Slot details (doctor, room, time) rarely change; pages are generated on first request and refreshed at most every 60 s. Unknown ids call `notFound()` and show the custom 404 page. |
| `/dashboard` | Client Component (`Bookings.tsx`, TanStack Query) | Per-user, interactive data with an optimistic mutation; needs the browser session token, loading/error states and cache updates on the client. |
| `/staff` | SSR (dynamic) Server Component | Per-user, role-restricted data; the role is checked again on the server with `getServerSession` and the data is never cached. |
| `/login` | Client Component | Form state and `signIn()` from NextAuth run in the browser. |

Shared layout (`app/layout.tsx`, navbar + footer) is a Server Component; only small interactive pieces (`AuthButton`, `Providers`, forms) are Client Components.
