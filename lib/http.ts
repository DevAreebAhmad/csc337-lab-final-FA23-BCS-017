import { NextResponse } from "next/server";
export const err = (status: number, code: string, message: string) =>
  NextResponse.json({ error: { code, message } }, { status });
