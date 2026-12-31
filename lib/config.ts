export const STUDENT_NAME = "Areeb Ahmad";
export const REG_NO = "FA23-BCS-017";
// Variant 3 (from midterm): A = Clinic slot, B = Appointment, 409 = Slot already taken
export const LABELS = { resource: "Clinic slot", resources: "Clinic slots", booking: "Appointment", bookings: "Appointments" };

// Server side base URL of the REST API (set in Vercel env settings, never committed)
export function apiBase(): string {
  if (process.env.API_BASE_URL) return process.env.API_BASE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}/api/v1`;
  return "http://localhost:3000/api/v1";
}
// Browser side base URL
export const PUBLIC_API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "/api/v1";
