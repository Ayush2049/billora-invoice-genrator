import fs from "fs";
import path from "path";
import Mustache from "mustache";

export function compileTemplate(data: any) {
  const templatePath = path.join(process.cwd(), "src/templates/invoice.html");
  const cssPath = path.join(process.cwd(), "src/styles/invoice.css");

  let template = fs.readFileSync(templatePath, "utf8");
  const css = fs.readFileSync(cssPath, "utf8");

  // ✅ Wrap invoice with pdf-only root (does NOT affect preview)
  template = template.replace(
    '<div class="invoice">',
    '<div class="invoice pdf-root">'
  );

  // ✅ Inject CSS safely before </head>
  const htmlWithCss = template.replace(
    /<\/head>/i,
    `<style>${css}</style></head>`
  );

  const finalHtml = Mustache.render(htmlWithCss, data);

  // 🔍 Safety check
  if (!finalHtml || finalHtml.trim().length < 50) {
    throw new Error("Generated HTML is empty");
  }

  return finalHtml;
}
