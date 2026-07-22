// src/components/pdf/PackageSection.js

import { PDF_THEME } from "./Theme";

export function addPackageSection(doc, trip, y) {

    const { colors, fonts } = PDF_THEME;

    doc.setFillColor(...colors.lightGray);

    doc.roundedRect(15, y, 180, 38, 3, 3, "F");

    y += 10;

    doc.setFontSize(fonts.heading);

    doc.setTextColor(...colors.primary);

    doc.text("PACKAGE INFORMATION", 20, y);

    y += 10;

    doc.setFontSize(fonts.body);

    doc.setTextColor(...colors.black);

    doc.text(`Destination : ${trip.destination}`, 20, y);

    y += 7;

    doc.text(`Package : ${trip.title}`, 20, y);

    y += 7;

    doc.text(`Duration : ${trip.duration}`, 20, y);

    return y + 8;
}