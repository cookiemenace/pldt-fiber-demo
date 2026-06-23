/**
 * Generates the PRINT-READY scan target: a clean, high-contrast, OCR-optimized label
 * carrying the canned serial HWTC4A7F2B91 in large monospace. Outputs:
 *   public/scan-target.pdf  (vector, A6 landscape — print this for a live scan)
 *   public/scan-target.png  (raster, for on-screen reference)
 * Run: pnpm gen:scan-target
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";
import { Resvg } from "@resvg/resvg-js";

const SERIAL = "HWTC4A7F2B91";
const here = dirname(fileURLToPath(import.meta.url));
const outDir = resolve(here, "../public");
mkdirSync(outDir, { recursive: true });

/* ---------- PNG (A6 landscape @ ~300dpi, big monospace serial) ---------- */
const W = 1748;
const H = 1240;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <rect x="44" y="44" width="${W - 88}" height="${H - 88}" fill="none" stroke="#000000" stroke-width="6"/>
  <text x="${W / 2}" y="330" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="78" font-weight="bold" fill="#111111">PLDT Home Fiber</text>
  <text x="${W / 2}" y="430" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="52" fill="#555555">S/N:</text>
  <text x="${W / 2}" y="740" text-anchor="middle" font-family="'Courier New', 'DejaVu Sans Mono', monospace" font-weight="bold" font-size="155" letter-spacing="6" fill="#000000">${SERIAL}</text>
  <text x="${W / 2}" y="${H - 150}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="40" fill="#8a8a8a">Scan target — PLDT Fiber Prepaid demo</text>
</svg>`;
const png = new Resvg(svg, {
  fitTo: { mode: "width", value: W },
  font: { loadSystemFonts: true },
}).render().asPng();
writeFileSync(resolve(outDir, "scan-target.png"), png);

/* ---------- PDF (A6 landscape, Courier-Bold — vector, print-perfect) ---------- */
const A6L = [420.94, 297.64]; // points (A6 landscape)
const [pw, ph] = A6L;
const doc = new PDFDocument({ size: A6L, margin: 0 });
const chunks = [];
doc.on("data", (c) => chunks.push(c));
doc.on("end", () => writeFileSync(resolve(outDir, "scan-target.pdf"), Buffer.concat(chunks)));

doc.rect(16, 16, pw - 32, ph - 32).lineWidth(2).stroke("#000000");
doc.fillColor("#111111").font("Helvetica-Bold").fontSize(20).text("PLDT Home Fiber", 0, 70, { width: pw, align: "center" });
doc.fillColor("#555555").font("Helvetica").fontSize(14).text("S/N:", 0, 104, { width: pw, align: "center" });
doc.fillColor("#000000").font("Courier-Bold").fontSize(40).text(SERIAL, 0, 155, { width: pw, align: "center", characterSpacing: 1 });
doc.fillColor("#8a8a8a").font("Helvetica").fontSize(10).text("Scan target — PLDT Fiber Prepaid demo", 0, ph - 56, { width: pw, align: "center" });
doc.end();

console.log("✓ wrote public/scan-target.png and public/scan-target.pdf (serial " + SERIAL + ")");
