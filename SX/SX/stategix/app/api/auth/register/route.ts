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
    return NextResponse.json({ error: "Nom, e-mail et mot de passe sont requis." }, { status: 400 });
  }

  const { name, email, password } = body as Record<string, unknown>;
  const normalizedName = typeof name === "string" ? name.trim() : "";
  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!normalizedName || normalizedName.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return NextResponse.json({ error: "Veuillez fournir un nom et une adresse e-mail valides." }, { status: 400 });
  }
  if (typeof password !== "string" || password.length < 8 || password.length > 128) {
    return NextResponse.json({ error: "Le mot de passe doit contenir entre 8 et 128 caractères." }, { status: 400 });
  }

  try {
    const createUser = db.transaction(() => {
      const result = db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)").run(normalizedName, normalizedEmail, hashPassword(password));
      db.prepare("INSERT INTO profiles (user_id) VALUES (?)").run(result.lastInsertRowid);
      return { id: Number(result.lastInsertRowid), token: createSession(Number(result.lastInsertRowid)) };
    });
    const user = createUser();
    const response = NextResponse.json({ user: { id: user.id, name: normalizedName, email: normalizedEmail, role: "user" }, redirect: "/dashboard" }, { status: 201 });
    response.cookies.set("strategix_session", user.token, { httpOnly: true, sameSite: "lax", path: "/", secure: process.env.NODE_ENV === "production" });
    return response;
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return NextResponse.json({ error: "Cet e-mail est déjà utilisé." }, { status: 409 });
    }
    return NextResponse.json({ error: "Impossible de créer le compte pour le moment." }, { status: 500 });
  }
}
