import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { err } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const r = db.getResource((await params).id);
  return r ? NextResponse.json(r) : err(404, "NOT_FOUND", "Clinic slot not found");
}
