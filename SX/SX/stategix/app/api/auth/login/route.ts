import { NextResponse } from "next/server";
import db, { createSession, hashPassword } from "@/lib/db";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json({ error: "E-mail et mot de passe requis." }, { status: 400 });
  }

  const { email, password } = body as Record<string, unknown>;
  if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password) {
    return NextResponse.json({ error: "E-mail et mot de passe requis." }, { status: 400 });
  }

  const user = db.prepare("SELECT id, name, email, role FROM users WHERE email = ? AND password = ?").get(email.trim().toLowerCase(), hashPassword(password)) as { id: number; name: string; email: string; role: "user" | "admin" } | undefined;
  if (!user) return NextResponse.json({ error: "Identifiants incorrects." }, { status: 401 });
  const response = NextResponse.json({ user, redirect: user.role === "admin" ? "/admin" : "/dashboard" });
  response.cookies.set("strategix_session", createSession(user.id), { httpOnly: true, sameSite: "lax", path: "/", secure: process.env.NODE_ENV === "production" });
  return response;
}
