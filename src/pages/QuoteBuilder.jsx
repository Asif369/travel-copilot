import { addHeader } from "../components/pdf/Header";
import { useState } from "react";
import Layout from "../components/Layout";
import itineraries from "../data/itineraries";
import jsPDF from "jspdf";

export default function QuoteBuilder() {
    const [customer, setCustomer] = useState("");
const [destination, setDestination] = useState("");
const [hotel, setHotel] = useState("");
const [meal, setMeal] = useState("");
const [selectedHotel, setSelectedHotel] = useState("");
const [selectedMealPlan, setSelectedMealPlan] = useState("");
const [quote, setQuote] = useState("");
const [selectedTrip, setSelectedTrip] = useState("");
const trip = itineraries.find(
  (t) => t.id === Number(selectedTrip)
);
const selectedHotelData =
trip?.hotels.find(
(h) => h.name === selectedHotel
);

const selectedMealData =
trip?.mealPlans.find(
(m) => m.type === selectedMealPlan
);
const hotelPrice =
selectedHotelData
? selectedHotelData.pricePerPerson
: 0;

let mealSupplement = 0;

if (selectedMealData && selectedHotelData) {

const hotelName = selectedHotelData.name;

if (hotelName.includes("Juweira"))
mealSupplement = selectedMealData.juweira;

else if (hotelName.includes("Fanar"))
mealSupplement = selectedMealData.fanar;

else if (hotelName.includes("Hilton"))
mealSupplement = selectedMealData.hilton;

else if (hotelName.includes("Ramada"))
mealSupplement = selectedMealData.ramada;

else if (hotelName.includes("Golden"))
mealSupplement = selectedMealData.goldenTulip;

else if (hotelName.includes("Crowne"))
mealSupplement = selectedMealData.crowne;

}

const totalPrice =
hotelPrice + mealSupplement;

const generatePDF = () => {
  const doc = new jsPDF();
  const pageHeight = doc.internal.pageSize.getHeight();

const checkPageBreak = (requiredSpace = 20) => {

  if (y + requiredSpace > pageHeight - 20) {


    doc.addPage();
addHeader(doc)
    y = 40;

  }

};

  // ===== HEADER =====
addHeader(doc);
// ===== Quotation Details =====
const quotationNo = "QT-" + Date.now().toString().slice(-6);
const today = new Date().toLocaleDateString();

doc.setFontSize(11);

doc.text(`Quotation No: ${quotationNo}`, 20, 40);
doc.text(`Date: ${today}`, 140, 40);

  doc.setFontSize(12);
// ===== PACKAGE DETAILS =====
doc.setFillColor(240, 240, 240);
doc.rect(15, 47, 180, 8, "F");

doc.setFontSize(13);
doc.setTextColor(25, 118, 210);
doc.text("PACKAGE DETAILS", 20, 55);

doc.setTextColor(0, 0, 0);

let y = 70;
const lineGap = 10;

doc.text(`Customer: ${customer}`, 20, y);
y += lineGap;

doc.text(`Destination: ${trip.destination}`, 20, y);
y += lineGap;

doc.text(`Package: ${trip.title}`, 20, y);
y += lineGap;

doc.text(`Duration: ${trip.duration}`, 20, y);
y += 15;

// ===== ACCOMMODATION =====

doc.setFillColor(245, 245, 245);
doc.roundedRect(15, y, 180, 45, 3, 3, "F");

doc.setFontSize(13);
doc.setTextColor(25, 118, 210);
doc.text("ACCOMMODATION", 20, y + 8);

doc.setTextColor(0, 0, 0);
doc.setFontSize(11);

doc.text(`Hotel: ${selectedHotel}`, 20, y + 18);

doc.text(`Meal Plan: ${selectedMealPlan}`, 20, y + 26);

doc.text(`Room Price: USD ${hotelPrice}`, 110, y + 18);

doc.text(`Meal Supplement: USD ${mealSupplement}`, 110, y + 26);

// Move below the card
y += 55;
const total = hotelPrice + mealSupplement;

// ===== PRICE SUMMARY =====

doc.setFillColor(25, 118, 210);
doc.roundedRect(15, y, 180, 28, 3, 3, "F");

doc.setTextColor(255, 255, 255);

doc.setFontSize(12);
doc.text("TOTAL PACKAGE PRICE", 55, y + 10);

doc.setFontSize(20);
doc.text(`USD ${total} PER PERSON`, 38, y + 22);

// Return to black text
doc.setTextColor(0, 0, 0);

// Move below the box
y += 40;

doc.setFontSize(16);
doc.text("ITINERARY", 20, y);

y += 10;

doc.setFontSize(11);
trip.itinerary.forEach((day) => {
    checkPageBreak(55);

  // DAY
  doc.setFontSize(13);
  doc.setTextColor(25,118,210);
  doc.text(`DAY ${day.day}`, 20, y);

  y += 3;

  doc.setDrawColor(200);
  doc.line(20, y, 70, y);

  y += 8;

  // TITLE
  doc.setFontSize(12);
  doc.setTextColor(0,0,0);
  doc.text(day.title, 20, y);

  y += 8;

  // DESCRIPTION
  doc.setFontSize(10);

  const description = doc.splitTextToSize(day.description, 170);

  doc.text(description, 20, y);

  y += description.length * 5;

  y += 5;

  // HIGHLIGHTS
  doc.setFontSize(10);
  doc.setTextColor(25,118,210);
  doc.text("Highlights", 20, y);

  y += 6;

  doc.setTextColor(0,0,0);

  day.highlights.forEach((item) => {

    doc.text(`• ${item}`, 25, y);

    y += 5;

  });

  y += 8;

});
// ==========================
// INCLUSIONS
// ==========================
checkPageBreak(55);
doc.setFontSize(13);
doc.setTextColor(25,118,210);
doc.text("INCLUSIONS", 20, y);

y += 8;

doc.setFontSize(10);
doc.setTextColor(0,0,0);

trip.inclusions.forEach((item) => {

  doc.text(`✓ ${item}`, 25, y);

  y += 6;

});

y += 8;
// ==========================
// EXCLUSIONS
// ==========================
checkPageBreak(55);
doc.setFontSize(13);
doc.setTextColor(25,118,210);
doc.text("EXCLUSIONS", 20, y);

y += 8;

doc.setFontSize(10);
doc.setTextColor(0,0,0);

trip.exclusions.forEach((item) => {

  doc.text(`✗ ${item}`, 25, y);

  y += 6;

});

y += 8;
// ==========================
// IMPORTANT NOTES
// ==========================

doc.setFontSize(13);
doc.setTextColor(25,118,210);
doc.text("IMPORTANT NOTES", 20, y);

y += 8;

doc.setFontSize(10);
doc.setTextColor(0,0,0);

trip.notes.forEach((item) => {

  doc.text(`• ${item}`, 25, y);

  y += 6;

});
  doc.save(`Quotation_${customer}.pdf`);
};
  return (
    <Layout title="💰 Quote Builder">

      <h1>💰 Quote Builder</h1>

      <p style={{ fontSize: "18px", marginBottom: "30px" }}>
        Generate quotations in seconds.
      </p>
<select
value={selectedTrip}
onChange={(e) => setSelectedTrip(e.target.value)}
style={{
width: "350px",
padding: "12px",
marginBottom: "15px",
display: "block"
}}
>

<option value="">Select Itinerary</option>

{itineraries.map((trip) => (
<option key={trip.id} value={trip.id}>
{trip.title}
</option>
))}

</select>
      <input
value={customer}
onChange={(e)=>setCustomer(e.target.value)}
placeholder="Customer Name"
style={{
width:"350px",
padding:"12px",
marginBottom:"15px",
display:"block"
}}
/>

      <input
  value={trip ? trip.destination : ""}
  readOnly
  placeholder="Destination"
  style={{
    width: "350px",
    padding: "12px",
    marginBottom: "15px",
    display: "block"
  }}
/>

  <select
value={selectedHotel}
onChange={(e)=>setSelectedHotel(e.target.value)}
style={{
width:"350px",
padding:"12px",
marginBottom:"15px",
display:"block"
}}
>

<option value="">Select Hotel</option>

{trip &&
trip.hotels.map((hotel)=>(
<option key={hotel.name} value={hotel.name}>
{hotel.name}
</option>
))
}

</select>

   <select
value={selectedMealPlan}
onChange={(e)=>setSelectedMealPlan(e.target.value)}
style={{
width:"350px",
padding:"12px",
marginBottom:"25px",
display:"block"
}}
>

<option value="">Select Meal Plan</option>

{trip &&
trip.mealPlans.map((plan)=>(
<option key={plan.type} value={plan.type}>
{plan.type}
</option>
))
}

</select>

      <button
onClick={()=>{
const trip = itineraries.find(
(t) => t.id === Number(selectedTrip)
);

if (!trip) {
alert("Please select an itinerary.");
return;
}

setQuote(`Dear ${customer},

Thank you for contacting AFAQ Travel.

Destination:
${trip.destination}

Package:
${trip.title}

Duration:
${trip.duration}

Hotel:
${selectedHotel}

Hotel Price:
USD ${hotelPrice}

Meal Plan:
${selectedMealPlan}

Meal Supplement:
USD ${mealSupplement}

Total Package Price:
USD ${totalPrice} per person

Please let us know your preferred travel dates so we can prepare the final quotation.

Best Regards,

AFAQ Travel`);
}}
style={{
padding:"14px 30px",
border:"none",
borderRadius:"8px",
background:"#1976d2",
color:"white",
cursor:"pointer"
}}
>
Generate Quote
</button>
<button
    onClick={generatePDF}
    style={{
        padding: "14px 30px",
        border: "none",
        borderRadius: "8px",
        background: "#28a745",
        color: "white",
        cursor: "pointer",
        marginLeft: "15px"
    }}
>
    Download PDF
</button>
{quote && (

<div
style={{
marginTop:"30px",
background:"#fff",
padding:"20px",
borderRadius:"12px",
whiteSpace:"pre-wrap"
}}
>

<h3>Generated Quote</h3>

<p>{quote}</p>

<button
onClick={()=>{
navigator.clipboard.writeText(quote);
alert("Quote copied!");
}}
style={{
padding:"10px 20px",
background:"#1976d2",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer"
}}
>
📋 Copy Quote
</button>

</div>

)}

    </Layout>
  );
}