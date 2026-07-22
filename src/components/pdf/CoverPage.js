// src/components/pdf/CoverPage.js

import { PDF_THEME } from "./Theme";

export function addCoverPage(doc, data) {

    const { customer, trip } = data;

    const { colors, fonts } = PDF_THEME;

    let y = 55;

    // Main Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(...colors.primary);

    doc.text(trip.title.toUpperCase(), 105, y, {
        align: "center",
    });

    y += 14;

    // Duration
    doc.setFontSize(14);
    doc.setTextColor(...colors.secondary);

    doc.text(
        trip.duration,
        105,
        y,
        { align: "center" }
    );

    y += 18;

    // Decorative Line
    doc.setDrawColor(...colors.primary);
    doc.setLineWidth(0.8);

    doc.line(35, y, 175, y);

    y += 20;

    // Customer Card
    doc.setFillColor(...colors.lightGray);

    doc.roundedRect(30, y, 150, 36, 4, 4, "F");

    doc.setFontSize(fonts.heading);
    doc.setTextColor(...colors.primary);

    doc.text("Prepared For", 105, y + 10, {
        align: "center",
    });

    doc.setFontSize(16);
    doc.setTextColor(...colors.black);

    doc.text(customer || "Guest", 105, y + 24, {
        align: "center",
    });

    y += 55;

    // Destination
    doc.setFontSize(fonts.heading);
    doc.setTextColor(...colors.primary);

    doc.text("Destination", 20, y);

    y += 8;

    doc.setFontSize(fonts.body);
    doc.setTextColor(...colors.black);

    doc.text(trip.destination, 20, y);

    y += 18;

    // Package
    doc.setFontSize(fonts.heading);
    doc.setTextColor(...colors.primary);

    doc.text("Travel Package", 20, y);

    y += 8;

    doc.setFontSize(fonts.body);
    doc.setTextColor(...colors.black);

    doc.text(trip.title, 20, y);

    y += 18;

    // Generated Date
    doc.setFontSize(fonts.heading);
    doc.setTextColor(...colors.primary);

    doc.text("Prepared On", 20, y);

    y += 8;

    doc.setFontSize(fonts.body);
    doc.setTextColor(...colors.black);

    doc.text(
        new Date().toLocaleDateString(),
        20,
        y
    );

}