// src/components/pdf/Footer.js

import { PDF_THEME } from "./Theme";

export function addFooter(doc) {

  const { colors, fonts, page } = PDF_THEME;

  const footerY = page.height - 12;

  doc.setDrawColor(...colors.border);

  doc.line(15, footerY - 5, 195, footerY - 5);

  doc.setFontSize(fonts.small);

  doc.setTextColor(...colors.secondary);

  doc.text(
    "AFAQ Travel & Tourism",
    15,
    footerY
  );

  doc.text(
    "www.afaqtourism.com",
    82,
    footerY
  );

  doc.text(
    `Page ${doc.getCurrentPageInfo().pageNumber}`,
    170,
    footerY
  );
}