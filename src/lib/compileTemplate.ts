import fs from "fs";
import path from "path";
import Mustache from "mustache";

export function compileTemplate(data: any) {
  const templatePath = path.join(process.cwd(), "src/templates/invoice.html");
  const cssPath = path.join(process.cwd(), "src/styles/invoice.css");

  const template = fs.readFileSync(templatePath, "utf8");
  const css = fs.readFileSync(cssPath, "utf8");

  // 🔥 Inject CSS safely before </head> (regex, not string match)
  const htmlWithCss = template.replace(
    /<\/head>/i,
    `<style>${css}</style></head>`
  );

  const finalHtml = Mustache.render(htmlWithCss, data);

  // 🔍 SAFETY CHECK (important)
  if (!finalHtml || finalHtml.trim().length < 50) {
    throw new Error("Generated HTML is empty");
  }

  return finalHtml;
}
