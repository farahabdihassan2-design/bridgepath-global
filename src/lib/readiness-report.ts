import { completion, legalIds, paymentIds, readiness, listings, type AppState } from "./bridgepath";

export async function createReadinessReport(state: AppState): Promise<Blob> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  await document.fonts.ready;
  const pdf = await PDFDocument.create();
  pdf.setTitle("BridgePath Readiness Report");
  pdf.setAuthor("BridgePath");
  pdf.setSubject("Self-reported candidate preparation and global skill mobility");
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("PDF rendering is unavailable in this browser.");
  const ctx = context;
  const css = getComputedStyle(document.documentElement);
  function color(token: string) {
    ctx.fillStyle = css.getPropertyValue(token).trim();
    ctx.fillRect(0, 0, 1, 1);
    const pixel = ctx.getImageData(0, 0, 1, 1).data;
    return rgb((pixel[0] ?? 0) / 255, (pixel[1] ?? 0) / 255, (pixel[2] ?? 0) / 255);
  }
  const ink = color("--foreground");
  const muted = color("--muted-foreground");
  const accent = color("--primary");
  const border = color("--border");
  let page = pdf.addPage([595.28, 841.89]);
  let y = 790;
  const width = 491;
  function nextPage() {
    page = pdf.addPage([595.28, 841.89]);
    y = 790;
  }
  async function text(value: string, size = 11, strong = false, tone = ink) {
    const font = strong ? bold : regular;
    const words = value.split(/\s+/u);
    const lines: string[] = [];
    let line = "";
    function measure(s: string) {
      try {
        return font.widthOfTextAtSize(s, size);
      } catch {
        ctx.font = `${strong ? "bold" : "normal"} ${size}px sans-serif`;
        return ctx.measureText(s).width;
      }
    }
    for (const word of words) {
      if (line && measure(`${line} ${word}`) > width) {
        lines.push(line);
        line = "";
      }
      if (line) line += " ";
      for (const character of word) {
        if (measure(line + character) > width) {
          lines.push(line);
          line = "";
        }
        line += character;
      }
    }
    if (line.trim()) lines.push(line.trim());
    for (const item of lines) {
      if (y < 85) nextPage();
      try {
        font.encodeText(item);
        page.drawText(item, { x: 52, y, size, font, color: tone });
      } catch {
        // Preserve names in any script using browser fonts when Helvetica lacks a glyph.
        canvas.width = Math.ceil(width * 3);
        canvas.height = Math.ceil(size * 2 * 3);
        ctx.scale(3, 3);
        ctx.font = `${strong ? "bold" : "normal"} ${size}px sans-serif`;
        ctx.fillStyle = css.getPropertyValue("--foreground").trim();
        ctx.fillText(item, 0, size * 1.3);
        const image = await pdf.embedPng(canvas.toDataURL("image/png"));
        page.drawImage(image, { x: 52, y: y - size * 0.7, width, height: size * 2 });
      }
      y -= size * 1.5;
    }
  }
  async function section(title: string) {
    if (y < 140) nextPage();
    y -= 18;
    page.drawLine({ start: { x: 52, y }, end: { x: 543, y }, thickness: 0.6, color: border });
    y -= 24;
    await text(title, 13, true, accent);
    y -= 5;
  }
  const scores = readiness(state);
  await text("BridgePath", 25, true, accent);
  await text("Readiness Report", 19, true);
  await text(
    `Prepared ${new Date().toISOString().slice(0, 10)} · Device-saved progress`,
    9,
    false,
    muted,
  );
  await section("Candidate profile");
  await text(state.candidate.name || "Name not provided", 15, true);
  await text(
    `${state.candidate.role || "Role not provided"} · ${state.candidate.years} years of experience`,
  );
  await text(`Skill Passport: ${state.passport?.id ?? "Not yet generated"}`);
  await text(`Selected country: ${state.region} · ${state.pathway}`);
  await section("Readiness overview");
  await text(`Overall candidate readiness: ${scores.overall}%`, 16, true);
  await text(`Skill verification: ${scores.skills}/100`);
  await text(`Legal & payment preparation: ${scores.access}%`);
  await text(`Network & milestones: ${scores.network}%`);
  await text("Weighting: skills 40%, legal & payment 35%, engagement 25%.", 9, false, muted);
  await section("Preparation & engagement");
  await text(
    `Legal checklist: ${completion(state.legal, legalIds)}% (${legalIds.filter((id) => state.legal.includes(id)).length} of ${legalIds.length} steps)`,
  );
  await text(
    `Payment readiness: ${completion(state.payment, paymentIds)}% (${paymentIds.filter((id) => state.payment.includes(id)).length} of ${paymentIds.length} steps)`,
  );
  await text(`Completed fellowship milestones: ${state.milestone}`);
  await text(`Saved applications: ${state.applications.length}`, 11, true);
  for (const id of state.applications)
    await text(`• ${listings.find((item) => item.id === id)?.name ?? id}`);
  await text(`Saved mentor requests: ${state.mentors.length}`, 11, true);
  for (const id of state.mentors)
    await text(`• ${listings.find((item) => item.id === id)?.name ?? id}`);
  await section("Important context");
  await text(
    "Demonstration. Self-reported data; not accredited verification or legal authorization. Saved applications and mentor requests are not sent to external partners. Readiness reflects preparation, not a hiring decision.",
    9,
    false,
    muted,
  );
  const pages = pdf.getPages();
  pages.forEach((sheet, index) => {
    sheet.drawText(`© 2026 BridgePath. All rights reserved.`, {
      x: 52,
      y: 40,
      size: 8,
      font: regular,
      color: muted,
    });
    sheet.drawText(`${index + 1} / ${pages.length}`, {
      x: 520,
      y: 40,
      size: 8,
      font: regular,
      color: muted,
    });
  });
  const bytes = await pdf.save();
  return new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
}

export async function deliverReadinessReport(blob: Blob) {
  const filename = "bridgepath-readiness-report.pdf";
  const file = new File([blob], filename, { type: blob.type });
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "BridgePath Readiness Report" });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
