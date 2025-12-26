import { NextResponse } from "next/server";
import { compileTemplate } from "@/lib/compileTemplate";
import { generatePdf } from "@/lib/generatePdf";

export async function POST(req: Request) {
  const data = await req.json();
  const html = compileTemplate(data);
  const pdf = await generatePdf(html);

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=invoice.pdf",
    },
  });
}
