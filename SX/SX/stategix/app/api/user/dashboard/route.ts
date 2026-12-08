import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import db, { getUserByToken } from "@/lib/db";
import { scoreTransition } from "@/lib/transition-score";

export async function GET() {
  const user = getUserByToken((await cookies()).get("strategix_session")?.value);
  if (!user) return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
  const profile = db.prepare(
    "SELECT diagnostic_score, diagnostic_level, diagnostic_date FROM profiles WHERE user_id = ?",
  ).get(user.id) as {
    diagnostic_score: number | null;
    diagnostic_level: string | null;
    diagnostic_date: string | null;
  } | undefined;
  const transitionSubmission = db.prepare(`
    SELECT payload, submitted_at
    FROM transition_questionnaires
    WHERE lower(json_extract(payload, '$.email')) = ?
    ORDER BY submitted_at DESC, id DESC
    LIMIT 1
  `).get(user.email.toLowerCase()) as { payload: string; submitted_at: string } | undefined;
  const transitionDiagnostic = transitionSubmission
    ? {
        ...scoreTransition(JSON.parse(transitionSubmission.payload) as Record<string, unknown>),
        submitted_at: transitionSubmission.submitted_at,
      }
    : null;
  const formations = db.prepare(`
    SELECT f.*, COALESCE(p.status, 'not_started') AS progress_status
    FROM formations f
    LEFT JOIN progress p ON p.formation_id = f.id AND p.user_id = ?
    WHERE f.level = ? OR f.level = 'Intermediate'
    LIMIT 3
  `).all(user.id, profile?.diagnostic_level ?? "Beginner");

  return NextResponse.json({
    user: { name: user.name },
    profile: profile ?? {},
    transitionDiagnostic,
    formations,
    coaching: db.prepare("SELECT * FROM coaching LIMIT 2").all(),
    messages: db.prepare("SELECT * FROM suggestions WHERE user_id = ? ORDER BY created_at DESC").all(user.id),
  });
}
