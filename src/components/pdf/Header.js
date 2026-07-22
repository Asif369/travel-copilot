// src/components/pdf/Header.js

import { PDF_THEME } from "./Theme";

export function addHeader(doc) {
  const { colors, fonts, page } = PDF_THEME;

  // ===========================
  // Top Blue Banner
  // ===========================
  doc.setFillColor(...colors.primary);
  doc.rect(0, 0, page.width, 32, "F");

  // ===========================
  // Company Name
  // ===========================
  doc.setTextColor(...colors.white);
  doc.setFontSize(fonts.title);
  doc.setFont("helvetica", "bold");

  doc.text("AFAQ TRAVEL & TOURISM", 20, 16);

  // ===========================
  // Tagline
  // ===========================
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");

  doc.text(
    "Creating Memorable Journeys Across Oman",
    20,
    24
  );

  // ===========================
  // Contact Details
  // ===========================
  doc.setFontSize(8);

  doc.text(
    "www.afaqtourism.com",
    135,
    13
  );

  doc.text(
    "info@afaqtourism.com",
    135,
    19
  );

  doc.text(
    "+968 XXXXXXXX",
    135,
    25
  );

  // ===========================
  // Decorative Line
  // ===========================
  doc.setDrawColor(...colors.primary);
  doc.setLineWidth(0.8);

  doc.line(15, 35, 195, 35);

  doc.setTextColor(...colors.black);
}