import Link from "next/link";

// SSG: fully static, no data
export const dynamic = "force-static";

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Campus Clinic Booking</h1>
      <p>Browse clinic slots at the campus medical centre and book an appointment. Staff confirm and complete appointments.</p>
      <div className="flex gap-3">
        <Link href="/resources" className="rounded bg-teal-700 px-4 py-2 text-white">Browse clinic slots</Link>
        <Link href="/dashboard" className="rounded border border-teal-700 px-4 py-2 text-teal-800">My appointments</Link>
        <Link href="/login" className="rounded border px-4 py-2">Login</Link>
      </div>
    </section>
  );
}
