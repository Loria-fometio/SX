import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getUserByToken } from "@/lib/db";
export async function GET() { const user = getUserByToken((await cookies()).get("strategix_session")?.value); return user ? NextResponse.json({ user }) : NextResponse.json({ error: "Non authentifié" }, { status: 401 }); }
