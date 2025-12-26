import { NextResponse } from "next/server";
import { compileTemplate } from "@/lib/compileTemplate";

export async function POST(req: Request) {
  try {
    const raw = await req.text(); // 👈 DO NOT USE req.json() yet
    const data = raw ? JSON.parse(raw) : {};

    const html = compileTemplate(data);

    return NextResponse.json({ success: true, html }, { status: 200 });
  } catch (err: any) {
    console.error("🔥 PREVIEW API CRASH:", err);

    return NextResponse.json(
      {
        success: false,
        error: err.message || "Preview error",
      },
      { status: 500 }
    );
  }
}
