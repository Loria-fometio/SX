import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import db, { getUserByToken, levelForScore } from "@/lib/db";

export async function POST(request: Request) {
  const user = getUserByToken((await cookies()).get("strategix_session")?.value);
  if (!user) return NextResponse.json({ error: "Connectez-vous avant d'enregistrer votre diagnostic." }, { status: 401 });
  const { answers } = await request.json() as { answers: { questionId: number; value: number }[] };
  const questions = db.prepare("SELECT id, weight FROM questions").all() as { id: number; weight: number }[];
  if (!Array.isArray(answers) || answers.length !== questions.length) return NextResponse.json({ error: "Toutes les réponses sont requises." }, { status: 400 });
  let score = 0;
  const save = db.transaction(() => {
    db.prepare("DELETE FROM diagnostic_answers WHERE user_id = ?").run(user.id);
    const insert = db.prepare("INSERT INTO diagnostic_answers (user_id, question_id, answer_value, score) VALUES (?, ?, ?, ?)");
    answers.forEach((answer) => { const question = questions.find((item) => item.id === answer.questionId); const value = Math.max(1, Math.min(5, Number(answer.value))); const weighted = value * (question?.weight ?? 1); score += weighted; insert.run(user.id, answer.questionId, value, weighted); });
  });
  save();
  const level = levelForScore(score);
  const date = new Date().toISOString();
  db.prepare("INSERT INTO profiles (user_id, diagnostic_score, diagnostic_level, diagnostic_date) VALUES (?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET diagnostic_score = excluded.diagnostic_score, diagnostic_level = excluded.diagnostic_level, diagnostic_date = excluded.diagnostic_date").run(user.id, score, level, date);
  const recommendations = db.prepare("SELECT id, title, description, level, duration, image_url FROM formations WHERE level = ? OR level = 'Intermediate' LIMIT 3").all(level);
  const coaching = db.prepare("SELECT id, title, coach, description FROM coaching LIMIT 2").all();
  return NextResponse.json({ score, level, recommendations, coaching, redirect: "/dashboard" });
}
