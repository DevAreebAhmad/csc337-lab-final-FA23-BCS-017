import Link from "next/link";
import ResourceCard from "@/components/ResourceCard";
import { apiBase } from "@/lib/config";
import type { Paged, Resource } from "@/lib/types";

// SSR: search + pagination depend on the query string, so render on every request (not cached)
export const dynamic = "force-dynamic";

export default async function ResourcesPage({ searchParams }: { searchParams: Promise<{ page?: string; q?: string }> }) {
  const { page = "1", q = "" } = await searchParams;
  const res = await fetch(`${apiBase()}/resources?page=${page}&limit=6&q=${encodeURIComponent(q)}`, { cache: "no-store" });
  const { data, meta }: Paged<Resource> = await res.json();
  const link = (p: number) => `/resources?page=${p}&q=${encodeURIComponent(q)}`;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Clinic slots</h1>
      <form className="flex gap-2">
        <input name="q" defaultValue={q} placeholder="Search by service, doctor or room" className="flex-1 rounded border px-3 py-1.5" />
        <button className="rounded bg-teal-700 px-4 text-white">Search</button>
      </form>
      {data.length === 0 && <p>No clinic slots match your search.</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((r) => <ResourceCard key={r.id} resource={r} />)}
      </div>
      <div className="flex items-center gap-3">
        {meta.page > 1 && <Link href={link(meta.page - 1)} className="underline">Previous</Link>}
        <span>Page {meta.page} of {meta.totalPages} ({meta.total} slots)</span>
        {meta.page < meta.totalPages && <Link href={link(meta.page + 1)} className="underline">Next</Link>}
      </div>
    </section>
  );
}
