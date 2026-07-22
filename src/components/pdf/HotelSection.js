// src/components/pdf/HotelSection.js

import { PDF_THEME } from "./Theme";

export function addHotelSection(
    doc,
    hotel,
    mealPlan,
    roomPrice,
    mealSupplement,
    y
) {

    const { colors, fonts } = PDF_THEME;

    doc.setFillColor(...colors.lightGray);

    doc.roundedRect(15, y, 180, 50, 4, 4, "F");

    y += 10;

    doc.setFont("helvetica","bold");
    doc.setFontSize(fonts.heading);
    doc.setTextColor(...colors.primary);

    doc.text("ACCOMMODATION",20,y);

    y += 10;

    doc.setFont("helvetica","normal");
    doc.setFontSize(fonts.body);
    doc.setTextColor(...colors.black);

    doc.text(`Hotel`,20,y);
    doc.text(hotel || "-",60,y);

    y += 7;

    doc.text(`Meal Plan`,20,y);
    doc.text(mealPlan || "-",60,y);

    y += 7;

    doc.text(`Room Price`,20,y);
    doc.text(`USD ${roomPrice}`,60,y);

    y += 7;

    doc.text(`Meal Supplement`,20,y);
    doc.text(`USD ${mealSupplement}`,60,y);

    return y + 12;

}