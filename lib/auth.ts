import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { apiBase } from "./config";
import { logger } from "./logger";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      name: "Campus account",
      credentials: { username: { label: "Username" }, password: { label: "Password", type: "password" } },
      async authorize(credentials) {
        const res = await fetch(`${apiBase()}/auth/login`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ username: credentials?.username, password: credentials?.password }),
        });
        if (!res.ok) {
          logger.warn({ status: res.status }, "login failed");
          return null;
        }
        const { accessToken, user } = await res.json();
        return { id: user.id, name: user.name ?? user.username, username: user.username, role: user.role, accessToken };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.accessToken = user.accessToken;
        token.username = user.username;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.role = token.role;
      session.user.username = token.username;
      session.accessToken = token.accessToken;
      return session;
    },
  },
};
