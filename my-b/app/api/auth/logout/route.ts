import { clearLoginCookies } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  await clearLoginCookies();
  return NextResponse.json({ massage: "Tizimdan chiqdingiz" });
}
