import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  // Correlation ID: reuse the incoming one or create a new one
  const correlationId = req.headers.get("x-correlation-id") ?? crypto.randomUUID();
  const headers = new Headers(req.headers);
  headers.set("x-correlation-id", correlationId);

  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/staff")) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token) {
      const url = new URL("/login", req.url);
      url.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(url, { headers: { "x-correlation-id": correlationId } });
    }
    if (pathname.startsWith("/staff") && token.role !== "staff") {
      return NextResponse.redirect(new URL("/?denied=staff", req.url), { headers: { "x-correlation-id": correlationId } });
    }
  }

  const res = NextResponse.next({ request: { headers } });
  res.headers.set("x-correlation-id", correlationId);
  return res;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
