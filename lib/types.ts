export type Role = "student" | "staff";
export interface Resource {
  id: string;
  title: string;
  doctor: string;
  location: string;
  startsAt: string;
  endsAt: string;
  available: boolean;
}
export type BookingStatus = "pending" | "confirmed" | "completed";
export interface Booking {
  id: string;
  resourceId: string;
  resourceTitle: string;
  student: string;
  reason: string;
  status: BookingStatus;
  createdAt: string;
  optimistic?: boolean;
}
export interface Paged<T> {
  data: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}
