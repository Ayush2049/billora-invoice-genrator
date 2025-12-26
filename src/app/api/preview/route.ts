import { NextResponse } from "next/server";
import { compileTemplate } from "@/lib/compileTemplate";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const html = compileTemplate(data);

    return NextResponse.json({
      success: true,
      html,
    });
  } catch (err: any) {
    console.error("PREVIEW API ERROR:", err);

    return NextResponse.json(
      {
        success: false,
        error: err.message ?? "Preview failed",
      },
      { status: 500 }
    );
  }
}
