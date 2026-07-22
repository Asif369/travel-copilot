// src/components/pdf/PriceSummary.js

import { PDF_THEME } from "./Theme";

export function addPriceSummary(doc,total,y){

    const { colors, fonts } = PDF_THEME;

    doc.setFillColor(...colors.primary);

    doc.roundedRect(15,y,180,28,4,4,"F");

    doc.setTextColor(...colors.white);

    doc.setFont("helvetica","bold");

    doc.setFontSize(fonts.subHeading);

    doc.text(
        "TOTAL PACKAGE PRICE",
        105,
        y+10,
        {
            align:"center"
        }
    );

    doc.setFontSize(18);

    doc.text(
        `USD ${total} PER PERSON`,
        105,
        y+21,
        {
            align:"center"
        }
    );

    return y+38;

}