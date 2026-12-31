"use client";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data } = useSession();
  if (!data) return <Link href="/login" className="rounded bg-white px-3 py-1 text-teal-800">Login</Link>;
  return (
    <span className="flex items-center gap-2">
      <span className="text-sm">{data.user.username} ({data.user.role})</span>
      <button onClick={() => signOut({ callbackUrl: "/" })} className="rounded bg-white px-3 py-1 text-teal-800">Logout</button>
    </span>
  );
}
