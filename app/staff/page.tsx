import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { apiBase } from "@/lib/config";
import type { Booking } from "@/lib/types";

// SSR: per-user staff data, never cached. Role checked again on the server.
export const dynamic = "force-dynamic";

export default async function StaffPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login?callbackUrl=/staff");
  if (session.user.role !== "staff") redirect("/?denied=staff");

  const res = await fetch(`${apiBase()}/bookings`, { headers: { authorization: `Bearer ${session.accessToken}` }, cache: "no-store" });
  const { data }: { data: Booking[] } = await res.json();
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Staff: all appointments</h1>
      {data.length === 0 && <p>No appointments yet.</p>}
      <table className="w-full border bg-white text-sm">
        <thead><tr className="bg-gray-100 text-left"><th className="p-2">ID</th><th className="p-2">Slot</th><th className="p-2">Student</th><th className="p-2">Status</th></tr></thead>
        <tbody>
          {data.map((b) => (
            <tr key={b.id} className="border-t"><td className="p-2">{b.id}</td><td className="p-2">{b.resourceTitle}</td><td className="p-2">{b.student}</td><td className="p-2">{b.status}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
