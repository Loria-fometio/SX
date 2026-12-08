import { NextResponse } from "next/server";
import db from "@/lib/db";
export async function GET() { return NextResponse.json({ formations: db.prepare("SELECT * FROM formations ORDER BY id").all() }); }
