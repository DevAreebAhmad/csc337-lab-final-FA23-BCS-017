import { NextResponse } from "next/server";
import { bearer, db } from "@/lib/db";
import { err } from "@/lib/http";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = bearer(req);
  if (!user) return err(401, "UNAUTHORIZED", "Login required");
  if (user.role !== "staff") return err(403, "FORBIDDEN", "Staff only");
  const { status } = await req.json().catch(() => ({}));
  const out = db.setStatus((await params).id, status);
  return NextResponse.json(out.body, { status: out.status });
}
