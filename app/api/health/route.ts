import { NextResponse } from "next/server";
import { apiBase } from "@/lib/config";
import { reqLogger } from "@/lib/logger";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const log = reqLogger(req);
  log.info({ path: "/api/health" }, "health check started");
  let api: "up" | "down" = "down";
  try {
    const res = await fetch(`${apiBase()}/resources?limit=1`, { cache: "no-store", signal: AbortSignal.timeout(3000) });
    api = res.ok ? "up" : "down";
  } catch (e) {
    log.error({ err: (e as Error).message }, "API unreachable");
  }
  const healthy = api === "up";
  const body = {
    status: healthy ? "ok" : "degraded",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    dependencies: { api },
  };
  log.info({ statusCode: healthy ? 200 : 503, api }, "health check finished");
  return NextResponse.json(body, { status: healthy ? 200 : 503 });
}
