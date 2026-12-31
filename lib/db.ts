// In-memory implementation of the midterm REST API contract (used as the API on Vercel).
import type { Booking, Resource, Role } from "./types";

interface User { id: string; username: string; password: string; role: Role; name: string }

const users: User[] = [
  { id: "u1", username: "student1", password: "pass1234", role: "student", name: "Student One" },
  { id: "u2", username: "staff1", password: "pass1234", role: "staff", name: "Staff One" },
];

const doctors = ["Dr. Ayesha Khan", "Dr. Bilal Raza", "Dr. Sana Malik", "Dr. Usman Tariq"];
const kinds = ["General Physician", "Dental Checkup", "Eye Checkup", "Counselling", "Physiotherapy"];

function makeSlots(): Resource[] {
  const base = new Date("2027-01-04T09:00:00Z").getTime();
  return Array.from({ length: 24 }, (_, i) => {
    const start = new Date(base + i * 45 * 60 * 1000 + Math.floor(i / 8) * 24 * 3600 * 1000);
    return {
      id: String(i + 1),
      title: `${kinds[i % kinds.length]} #${i + 1}`,
      doctor: doctors[i % doctors.length],
      location: `Medical Centre, Room ${101 + (i % 4)}`,
      startsAt: start.toISOString(),
      endsAt: new Date(start.getTime() + 30 * 60 * 1000).toISOString(),
      available: true,
    };
  });
}

type Store = { resources: Resource[]; bookings: Booking[]; seq: number };
const g = globalThis as unknown as { __store?: Store };
const store: Store = g.__store ?? (g.__store = { resources: makeSlots(), bookings: [], seq: 1 });

export const db = {
  login(username: string, password: string) {
    const u = users.find((x) => x.username === username && x.password === password);
    if (!u) return null;
    const accessToken = Buffer.from(JSON.stringify({ sub: u.id, username: u.username, role: u.role })).toString("base64url");
    return { accessToken, user: { id: u.id, username: u.username, name: u.name, role: u.role } };
  },
  verify(token: string | undefined) {
    if (!token) return null;
    try {
      const p = JSON.parse(Buffer.from(token, "base64url").toString());
      return users.find((u) => u.id === p.sub) ?? null;
    } catch {
      return null;
    }
  },
  listResources(page: number, limit: number, q: string) {
    const all = store.resources.filter((r) =>
      !q || `${r.title} ${r.doctor} ${r.location}`.toLowerCase().includes(q.toLowerCase()));
    const total = all.length;
    return {
      data: all.slice((page - 1) * limit, page * limit),
      meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  },
  getResource: (id: string) => store.resources.find((r) => r.id === id) ?? null,
  createBooking(student: string, resourceId: string, reason: string): { status: number; body: unknown } {
    const r = store.resources.find((x) => x.id === resourceId);
    if (!r) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Clinic slot not found" } } };
    if (!r.available) return { status: 409, body: { error: { code: "SLOT_TAKEN", message: "Slot already taken. Please choose another clinic slot." } } };
    r.available = false;
    const b: Booking = {
      id: `b${store.seq++}`, resourceId, resourceTitle: r.title, student, reason,
      status: "pending", createdAt: new Date().toISOString(),
    };
    store.bookings.push(b);
    return { status: 201, body: b };
  },
  myBookings: (student: string) => store.bookings.filter((b) => b.student === student),
  allBookings: () => store.bookings,
  setStatus(id: string, status: string): { status: number; body: unknown } {
    const order = ["pending", "confirmed", "completed"];
    const b = store.bookings.find((x) => x.id === id);
    if (!b) return { status: 404, body: { error: { code: "NOT_FOUND", message: "Appointment not found" } } };
    if (order.indexOf(status) !== order.indexOf(b.status) + 1)
      return { status: 409, body: { error: { code: "INVALID_TRANSITION", message: `Cannot move from ${b.status} to ${status}` } } };
    b.status = status as Booking["status"];
    return { status: 200, body: b };
  },
};

export function bearer(req: Request) {
  const h = req.headers.get("authorization") ?? "";
  return db.verify(h.startsWith("Bearer ") ? h.slice(7) : undefined);
}
