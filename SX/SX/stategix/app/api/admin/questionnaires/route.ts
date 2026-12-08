import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import db, { getUserByToken } from "@/lib/db";
import { scoreTransition } from "@/lib/transition-score";

export async function GET() {
  const admin = getUserByToken((await cookies()).get("strategix_session")?.value);
  if (admin?.role !== "admin") return NextResponse.json({ error: "Accès administrateur requis." }, { status: 403 });

  const rows = db.prepare("SELECT id, payload, status, submitted_at FROM transition_questionnaires ORDER BY submitted_at DESC, id DESC").all() as { id: number; payload: string; status: string; submitted_at: string }[];
  return NextResponse.json({ submissions: rows.map((row) => {
    const payload = JSON.parse(row.payload) as Record<string, unknown>;
    return { ...row, payload, score: scoreTransition(payload) };
  }) });
}