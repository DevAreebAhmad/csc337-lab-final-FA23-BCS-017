import { NextResponse } from "next/server";
import { bearer, db } from "@/lib/db";
import { err } from "@/lib/http";

export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const user = bearer(req);
  if (!user) return err(401, "UNAUTHORIZED", "Login required");
  if (user.role !== "student") return err(403, "FORBIDDEN", "Students only");
  return NextResponse.json({ data: db.myBookings(user.username) });
}
