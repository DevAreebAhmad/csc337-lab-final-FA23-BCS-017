import { notFound } from "next/navigation";
import Link from "next/link";
import { apiBase } from "@/lib/config";
import type { Resource } from "@/lib/types";

// ISR: each detail page is generated on first request and regenerated at most every 60 seconds
export const revalidate = 60;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

export default async function ResourceDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`${apiBase()}/resources/${encodeURIComponent(id)}`, { next: { revalidate: 60 } });
  if (res.status === 404) notFound();
  const r: Resource = await res.json();
  return (
    <section className="space-y-2">
      <Link href="/resources" className="text-sm text-teal-700 underline">&larr; All clinic slots</Link>
      <h1 className="text-2xl font-bold">{r.title}</h1>
      <p>Doctor: {r.doctor}</p>
      <p>Location: {r.location}</p>
      <p>Time: {new Date(r.startsAt).toUTCString()} to {new Date(r.endsAt).toUTCString()}</p>
      <p>Slot ID: <code>{r.id}</code></p>
      <Link href={`/dashboard?slot=${r.id}`} className="inline-block rounded bg-teal-700 px-4 py-2 text-white">Book this slot</Link>
    </section>
  );
}
