import { NextResponse } from "next/server";
import { bearer, db } from "@/lib/db";
import { err } from "@/lib/http";
import { reqLogger } from "@/lib/logger";

export async function POST(req: Request) {
  const log = reqLogger(req);
  const user = bearer(req);
  if (!user) return err(401, "UNAUTHORIZED", "Login required");
  if (user.role !== "student") return err(403, "FORBIDDEN", "Students only");
  const body = await req.json().catch(() => ({}));
  if (!body.resourceId || !body.reason || String(body.reason).trim().length < 3)
    return err(422, "VALIDATION", "resourceId and a reason (min 3 chars) are required");
  const out = db.createBooking(user.username, String(body.resourceId), String(body.reason).trim());
  log.info({ status: out.status, resourceId: body.resourceId }, "create booking");
  return NextResponse.json(out.body, { status: out.status });
}

// Staff only: all appointments (used by /staff)
export function GET(req: Request) {
  const user = bearer(req);
  if (!user) return err(401, "UNAUTHORIZED", "Login required");
  if (user.role !== "staff") return err(403, "FORBIDDEN", "Staff only");
  return NextResponse.json({ data: db.allBookings() });
}
