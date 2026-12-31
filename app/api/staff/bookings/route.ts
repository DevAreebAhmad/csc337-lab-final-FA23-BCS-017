import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { apiBase } from "@/lib/config";

export const dynamic = "force-dynamic";

// Role is checked again on the server, not only in middleware
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: { message: "Login required" } }, { status: 401 });
  if (session.user.role !== "staff") return NextResponse.json({ error: { message: "Staff only" } }, { status: 403 });
  const res = await fetch(`${apiBase()}/bookings`, { headers: { authorization: `Bearer ${session.accessToken}` }, cache: "no-store" });
  return NextResponse.json(await res.json(), { status: res.status });
}
