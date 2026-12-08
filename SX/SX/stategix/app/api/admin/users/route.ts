import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import db, { getUserByToken, hashPassword } from "@/lib/db";
import { scoreTransition } from "@/lib/transition-score";
export async function GET() {
  const user = getUserByToken((await cookies()).get("strategix_session")?.value);
  if (user?.role !== "admin") return NextResponse.json({ error: "Accès administrateur requis" }, { status: 403 });
  const transitionSubmissions = db.prepare("SELECT payload, submitted_at FROM transition_questionnaires ORDER BY submitted_at DESC, id DESC").all() as { payload: string; submitted_at: string }[];
  const latestSubmissionByEmail = new Map<string, { submittedAt: string; score: ReturnType<typeof scoreTransition> }>();
  for (const submission of transitionSubmissions) {
    const payload = JSON.parse(submission.payload) as Record<string, unknown> & { email?: string };
    const email = payload.email?.toLowerCase();
    if (email && !latestSubmissionByEmail.has(email)) {
      latestSubmissionByEmail.set(email, { submittedAt: submission.submitted_at, score: scoreTransition(payload) });
    }
  }
  const users = (db.prepare("SELECT u.id, u.name, u.email, p.diagnostic_score, p.diagnostic_level, p.diagnostic_date FROM users u LEFT JOIN profiles p ON p.user_id = u.id WHERE u.role = 'user' ORDER BY u.created_at DESC").all() as { id: number; name: string; email: string; diagnostic_score?: number; diagnostic_level?: string; diagnostic_date?: string }[]).map((user) => ({
    ...user,
    transition_questionnaire_submitted_at: latestSubmissionByEmail.get(user.email.toLowerCase())?.submittedAt ?? null,
    transition_score: latestSubmissionByEmail.get(user.email.toLowerCase())?.score.total ?? null,
    transition_score_label: latestSubmissionByEmail.get(user.email.toLowerCase())?.score.label ?? null,
  }));
  const scores = users.map((item) => item.diagnostic_score).filter((item): item is number => typeof item === "number");
  return NextResponse.json({ users, overview: { total: users.length, active: scores.length, averageScore: scores.length ? Math.round(scores.reduce((sum: number, score: number) => sum + score, 0) / scores.length) : 0 } });
}

export async function POST(request: Request) {
  const admin = getUserByToken((await cookies()).get("strategix_session")?.value);
  if (admin?.role !== "admin") return NextResponse.json({ error: "Accès administrateur requis." }, { status: 403 });

  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Informations du compte invalides." }, { status: 400 });

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 128) {
    return NextResponse.json({ error: "Vérifiez le nom, l’adresse e-mail et le mot de passe (8 à 128 caractères)." }, { status: 400 });
  }

  try {
    const createUser = db.transaction(() => {
      const result = db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')").run(name, email, hashPassword(password));
      db.prepare("INSERT INTO profiles (user_id) VALUES (?)").run(result.lastInsertRowid);
      return Number(result.lastInsertRowid);
    });
    return NextResponse.json({ user: { id: createUser(), name, email, role: "user" } }, { status: 201 });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return NextResponse.json({ error: "Cet e-mail possède déjà un compte." }, { status: 409 });
    }
    return NextResponse.json({ error: "Impossible de créer le compte pour le moment." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const admin = getUserByToken((await cookies()).get("strategix_session")?.value);
  if (admin?.role !== "admin") return NextResponse.json({ error: "Accès administrateur requis." }, { status: 403 });

  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Informations du compte invalides." }, { status: 400 });
  const id = Number(body.id);
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = body.password === undefined ? "" : typeof body.password === "string" ? body.password : null;
  if (!Number.isSafeInteger(id) || id < 1 || !name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password === null || (password !== "" && (password.length < 8 || password.length > 128))) {
    return NextResponse.json({ error: "Vérifiez le nom, l’adresse e-mail et le mot de passe (8 à 128 caractères si renseigné)." }, { status: 400 });
  }

  try {
    const result = password
      ? db.prepare("UPDATE users SET name = ?, email = ?, password = ? WHERE id = ? AND role = 'user'").run(name, email, hashPassword(password), id)
      : db.prepare("UPDATE users SET name = ?, email = ? WHERE id = ? AND role = 'user'").run(name, email, id);
    if (!result.changes) return NextResponse.json({ error: "Utilisateur introuvable." }, { status: 404 });
    return NextResponse.json({ user: { id, name, email, role: "user" } });
  } catch (error) {
    if (typeof error === "object" && error !== null && "code" in error && error.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return NextResponse.json({ error: "Cet e-mail possède déjà un compte." }, { status: 409 });
    }
    return NextResponse.json({ error: "Impossible de modifier cet utilisateur." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const admin = getUserByToken((await cookies()).get("strategix_session")?.value);
  if (admin?.role !== "admin") return NextResponse.json({ error: "Accès administrateur requis." }, { status: 403 });

  const body = await request.json().catch(() => null) as Record<string, unknown> | null;
  const id = Number(body?.id);
  if (!Number.isSafeInteger(id) || id < 1) return NextResponse.json({ error: "Identifiant utilisateur invalide." }, { status: 400 });

  const removeUser = db.transaction(() => {
    const target = db.prepare("SELECT id FROM users WHERE id = ? AND role = 'user'").get(id);
    if (!target) return false;
    db.prepare("DELETE FROM sessions WHERE user_id = ?").run(id);
    db.prepare("DELETE FROM diagnostic_answers WHERE user_id = ?").run(id);
    db.prepare("DELETE FROM suggestions WHERE user_id = ?").run(id);
    db.prepare("DELETE FROM progress WHERE user_id = ?").run(id);
    db.prepare("DELETE FROM profiles WHERE user_id = ?").run(id);
    db.prepare("DELETE FROM users WHERE id = ? AND role = 'user'").run(id);
    return true;
  });

  if (!removeUser()) return NextResponse.json({ error: "Utilisateur introuvable." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
