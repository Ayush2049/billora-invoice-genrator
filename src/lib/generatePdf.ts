import puppeteer from "puppeteer";

export async function generatePdf(html: string) {
  const browser = await puppeteer.launch({
    headless: "new",
  });

  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });

  const pdf = await page.pdf({
    format: "A4",
    printBackground: true,

    // 🔥 THIS FIXES THE BOTTOM GAP
    margin: {
      top: "1mm",
      right: "1mm",
      bottom: "1mm", // reduce this if still large
      left: "1mm",
    },
  });

  await browser.close();
  return pdf;
}
