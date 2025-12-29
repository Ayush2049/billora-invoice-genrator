import { compileTemplate } from "@/lib/compileTemplate";
import { generatePdf } from "@/lib/generatePdf";
import { Buffer } from "node:buffer";

export async function POST(req: Request) {
  const data = await req.json();
  const html = compileTemplate(data);

  const pdfUint8 = await generatePdf(html);

  // ✅ Convert to Node Buffer (safe, concrete type)
  const pdfBuffer = Buffer.from(pdfUint8);

  return new Response(pdfBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": "attachment; filename=invoice.pdf",
    },
  });
}
