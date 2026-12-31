import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { reqLogger } from "@/lib/logger";

export const dynamic = "force-dynamic";

export function GET(req: Request) {
  const log = reqLogger(req);
  const u = new URL(req.url);
  const page = Math.max(1, Number(u.searchParams.get("page")) || 1);
  const limit = Math.min(50, Math.max(1, Number(u.searchParams.get("limit")) || 6));
  const q = u.searchParams.get("q") ?? "";
  log.info({ page, limit, q }, "list resources");
  return NextResponse.json(db.listResources(page, limit, q));
}
