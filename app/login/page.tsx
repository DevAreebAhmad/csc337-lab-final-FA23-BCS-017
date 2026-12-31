"use client";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function LoginForm() {
  const params = useSearchParams();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const res = await signIn("credentials", { username, password, redirect: false });
    if (res?.error) return setError("Invalid username or password");
    // full navigation so middleware sees the new session cookie (avoids a cached prefetch redirect)
    window.location.href = params.get("callbackUrl") ?? "/dashboard";
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-3 rounded border bg-white p-6">
      <h1 className="text-xl font-bold">Login</h1>
      <label className="block text-sm">Username
        <input name="username" value={username} onChange={(e) => setUsername(e.target.value)} className="mt-1 block w-full rounded border px-2 py-1" />
      </label>
      <label className="block text-sm">Password
        <input name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full rounded border px-2 py-1" />
      </label>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button className="w-full rounded bg-teal-700 py-1.5 text-white">Login</button>
      <p className="text-xs text-gray-500">Test users: student1 / pass1234, staff1 / pass1234</p>
    </form>
  );
}

export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
