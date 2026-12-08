import { NextResponse } from "next/server";
import db from "@/lib/db";
export async function GET() { return NextResponse.json({ coaching: db.prepare("SELECT * FROM coaching ORDER BY id").all() }); }
