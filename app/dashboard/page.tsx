import Bookings from "./Bookings";

// Client Component (Bookings) with TanStack Query; page is protected by middleware
export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">My appointments</h1>
      <Bookings />
    </section>
  );
}
