import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import db, { getUserByToken } from "@/lib/db";
export async function POST(request: Request) { const admin = getUserByToken((await cookies()).get("strategix_session")?.value); if (admin?.role !== "admin") return NextResponse.json({ error: "Accès administrateur requis" }, { status: 403 }); const { userId, type, content } = await request.json(); if (!userId || !type || !content) return NextResponse.json({ error: "Informations incomplètes" }, { status: 400 }); db.prepare("INSERT INTO suggestions (user_id, admin_id, type, content) VALUES (?, ?, ?, ?)").run(userId, admin.id, type, content); return NextResponse.json({ ok: true }, { status: 201 }); }
