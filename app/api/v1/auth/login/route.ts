import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { err } from "@/lib/http";
import { reqLogger } from "@/lib/logger";

export async function POST(req: Request) {
  const log = reqLogger(req);
  const { username, password } = await req.json().catch(() => ({}));
  if (!username || !password) return err(422, "VALIDATION", "username and password are required");
  const result = db.login(username, password);
  log.info({ username, ok: !!result }, "login attempt");
  if (!result) return err(401, "UNAUTHORIZED", "Invalid credentials");
  return NextResponse.json(result);
}
