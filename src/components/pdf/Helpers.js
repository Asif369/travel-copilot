// src/components/pdf/Helpers.js

import { PDF_THEME } from "./Theme";

export function checkPageBreak(doc, y, requiredHeight = 30) {
  const pageHeight = PDF_THEME.page.height;

  if (y + requiredHeight > pageHeight - 25) {
    doc.addPage();
    return PDF_THEME.spacing.top;
  }

  return y;
}

export function drawDivider(doc, y) {
  doc.setDrawColor(...PDF_THEME.colors.border);
  doc.line(
    PDF_THEME.spacing.left,
    y,
    PDF_THEME.spacing.right,
    y
  );
}

export function writeParagraph(doc, text, x, y, width = 170) {
  const lines = doc.splitTextToSize(text, width);

  doc.text(lines, x, y);

  return y + lines.length * 5;
}

export function drawSectionTitle(doc, title, y) {
  doc.setFontSize(PDF_THEME.fonts.heading);

  doc.setTextColor(...PDF_THEME.colors.primary);

  doc.text(title, PDF_THEME.spacing.left, y);

  return y + 8;
}