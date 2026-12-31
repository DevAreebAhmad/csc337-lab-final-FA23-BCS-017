"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useState } from "react";
import BookingForm, { type BookingInput } from "@/components/BookingForm";
import { PUBLIC_API_BASE } from "@/lib/config";
import type { Booking } from "@/lib/types";

class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

async function api<T>(path: string, token: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${PUBLIC_API_BASE}${path}`, {
    ...init,
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, body?.error?.message ?? `Request failed (${res.status})`);
  return body as T;
}

export default function Bookings() {
  const { data: session } = useSession();
  const token = session?.accessToken ?? "";
  const qc = useQueryClient();
  const [apiError, setApiError] = useState<string | null>(null);
  const key = ["bookings", "mine"];

  const query = useQuery({
    queryKey: key,
    queryFn: () => api<{ data: Booking[] }>("/bookings/mine", token).then((r) => r.data),
    enabled: !!token,
  });

  const mutation = useMutation({
    mutationFn: (v: BookingInput) => api<Booking>("/bookings", token, { method: "POST", body: JSON.stringify(v) }),
    onMutate: async (v) => {
      setApiError(null);
      await qc.cancelQueries({ queryKey: key });
      const previous = qc.getQueryData<Booking[]>(key);
      const temp: Booking = {
        id: `temp-${Date.now()}`, resourceId: v.resourceId, resourceTitle: `Clinic slot ${v.resourceId}`,
        student: session?.user.username ?? "", reason: v.reason, status: "pending",
        createdAt: new Date().toISOString(), optimistic: true,
      };
      qc.setQueryData<Booking[]>(key, (old = []) => [...old, temp]);
      return { previous };
    },
    onError: (e, _v, ctx) => {
      qc.setQueryData(key, ctx?.previous); // roll back
      const ae = e as ApiError;
      setApiError(ae.status === 409 ? `Conflict: ${ae.message}` : ae.message);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: key }),
  });

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <BookingForm onSubmit={(v) => mutation.mutate(v)} apiError={apiError} pending={mutation.isPending} />
      <div>
        <h2 className="mb-2 font-semibold">Your appointments</h2>
        {(query.isLoading || !token) && <p>Loading appointments...</p>}
        {query.isError && <p role="alert" className="text-red-700">Could not load appointments: {(query.error as Error).message}</p>}
        {query.data && query.data.length === 0 && <p>No appointments yet.</p>}
        <ul className="space-y-2" data-testid="booking-list">
          {query.data?.map((b) => (
            <li key={b.id} className={`rounded border bg-white p-3 ${b.optimistic ? "opacity-60" : ""}`}>
              <p className="font-medium">{b.resourceTitle}</p>
              <p className="text-sm text-gray-600">Reason: {b.reason} &middot; Status: {b.status}{b.optimistic && " (saving...)"}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
