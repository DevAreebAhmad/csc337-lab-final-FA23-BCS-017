import "next-auth";
import "next-auth/jwt";
import type { Role } from "@/lib/types";

declare module "next-auth" {
  interface User { role: Role; accessToken: string; username: string }
  interface Session {
    accessToken: string;
    user: { name?: string | null; email?: string | null; image?: string | null; role: Role; username: string };
  }
}
declare module "next-auth/jwt" {
  interface JWT { role: Role; accessToken: string; username: string }
}
