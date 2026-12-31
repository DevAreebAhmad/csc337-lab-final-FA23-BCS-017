import Link from "next/link";
import type { Resource } from "@/lib/types";

export default function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <div className="rounded border bg-white p-4 shadow-sm">
      <h3 className="font-semibold">
        <Link href={`/resources/${resource.id}`} className="hover:underline">{resource.title}</Link>
      </h3>
      <p className="text-sm text-gray-600">{resource.doctor} &middot; {resource.location}</p>
      <p className="text-sm text-gray-600">{new Date(resource.startsAt).toUTCString()}</p>
      <span
        data-testid="availability"
        className={`mt-2 inline-block rounded px-2 py-0.5 text-xs font-medium ${resource.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
      >
        {resource.available ? "Available" : "Taken"}
      </span>
    </div>
  );
}
