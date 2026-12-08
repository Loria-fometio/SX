import { NextResponse } from "next/server";
import db from "@/lib/db";
export async function GET() { const questions = db.prepare("SELECT id, text, options, weight FROM questions ORDER BY position").all() as { id: number; text: string; options: string; weight: number }[]; return NextResponse.json({ questions: questions.map((question) => ({ ...question, options: JSON.parse(question.options) })) }); }
