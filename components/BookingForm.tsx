"use client";
import { useState } from "react";

export interface BookingInput { resourceId: string; reason: string }

export default function BookingForm({
  onSubmit, apiError, pending,
}: { onSubmit: (v: BookingInput) => void; apiError?: string | null; pending?: boolean }) {
  const [resourceId, setResourceId] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!resourceId.trim()) return setError("Please enter a clinic slot ID.");
    if (reason.trim().length < 3) return setError("Please enter a reason (at least 3 characters).");
    setError(null);
    onSubmit({ resourceId: resourceId.trim(), reason: reason.trim() });
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded border bg-white p-4" aria-label="booking form">
      <h2 className="font-semibold">Book an appointment</h2>
      <label className="block text-sm">
        Clinic slot ID
        <input value={resourceId} onChange={(e) => setResourceId(e.target.value)} className="mt-1 block w-full rounded border px-2 py-1" />
      </label>
      <label className="block text-sm">
        Reason
        <input value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1 block w-full rounded border px-2 py-1" />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {apiError && (
        <div role="alert" data-testid="api-error" className="rounded border border-red-300 bg-red-50 p-2 text-sm font-medium text-red-800">
          {apiError}
        </div>
      )}
      <button disabled={pending} className="rounded bg-teal-700 px-4 py-1.5 text-white disabled:opacity-50">
        {pending ? "Booking..." : "Book"}
      </button>
    </form>
  );
}
