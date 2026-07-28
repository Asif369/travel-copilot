import { useMemo, useState } from "react";
import jsPDF from "jspdf";
import itineraries from "../data/itineraries";
import { addHeader } from "../components/pdf/Header";

export default function useQuoteBuilder() {
  const [customer, setCustomer] = useState("");
  const [selectedDestination, setSelectedDestination] =
  useState("");

  const [selectedTrip, setSelectedTrip] = useState("");

  const [selectedHotel, setSelectedHotel] = useState("");

  const [selectedMealPlan, setSelectedMealPlan] = useState("");

  const [quote, setQuote] = useState("");

  //--------------------------------------------------
  // CURRENT TRIP
  //--------------------------------------------------

  const trip = useMemo(() => {
    return itineraries.find(
      (item) => item.id === Number(selectedTrip)
    );
  }, [selectedTrip]);

  //--------------------------------------------------
  // HOTEL
  //--------------------------------------------------

  const selectedHotelData = useMemo(() => {
    if (!trip) return null;

    return (
      trip.hotels.find(
        (hotel) =>
          hotel.name === selectedHotel
      ) || null
    );
  }, [trip, selectedHotel]);

  //--------------------------------------------------
  // MEAL PLAN
  //--------------------------------------------------

  const selectedMealData = useMemo(() => {
    if (!trip) return null;

    return (
      trip.mealPlans.find(
        (meal) =>
          meal.type === selectedMealPlan
      ) || null
    );
  }, [trip, selectedMealPlan]);

  //--------------------------------------------------
  // HOTEL PRICE
  //--------------------------------------------------

  const hotelPrice =
    selectedHotelData?.pricePerPerson || 0;

  //--------------------------------------------------
  // MEAL SUPPLEMENT
  //--------------------------------------------------

  const mealSupplement = useMemo(() => {
    if (!selectedMealData) return 0;

    if (!selectedHotelData) return 0;

    const hotel =
      selectedHotelData.name.toLowerCase();

    if (hotel.includes("juweira"))
      return selectedMealData.juweira;

    if (hotel.includes("fanar"))
      return selectedMealData.fanar;

    if (hotel.includes("hilton"))
      return selectedMealData.hilton;

    if (hotel.includes("ramada"))
      return selectedMealData.ramada;

    if (hotel.includes("golden"))
      return selectedMealData.goldenTulip;

    if (hotel.includes("crowne"))
      return selectedMealData.crowne;

    return 0;
  }, [
    selectedMealData,
    selectedHotelData,
  ]);

  //--------------------------------------------------
  // TOTAL
  //--------------------------------------------------

  const totalPrice =
    hotelPrice + mealSupplement;

  //--------------------------------------------------
  // GENERATE QUOTE
  //--------------------------------------------------

  function generateQuote() {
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
  }

  //--------------------------------------------------
  // COPY
  //--------------------------------------------------

  function copyQuote() {
    navigator.clipboard.writeText(quote);

    alert("Quote copied.");
  }

  //--------------------------------------------------
  // PDF
  //--------------------------------------------------

  function generatePDF() {
    if (!trip) {
      alert("Please select itinerary");

      return;
    }

    const doc = new jsPDF();

    addHeader(doc);

    doc.setFontSize(18);

    doc.text("Quotation", 20, 45);

    doc.setFontSize(11);

    doc.text(
      `Customer : ${customer}`,
      20,
      60
    );

    doc.text(
      `Destination : ${trip.destination}`,
      20,
      70
    );

    doc.text(
      `Package : ${trip.title}`,
      20,
      80
    );

    doc.text(
      `Duration : ${trip.duration}`,
      20,
      90
    );

    doc.text(
      `Hotel : ${selectedHotel}`,
      20,
      100
    );

    doc.text(
      `Meal Plan : ${selectedMealPlan}`,
      20,
      110
    );

    doc.text(
      `Price : USD ${totalPrice}`,
      20,
      120
    );

    doc.save(
      `Quotation_${customer}.pdf`
    );
  }

  return {
    itineraries,

    customer,
    setCustomer,

    selectedTrip,
    setSelectedTrip,

    selectedHotel,
    setSelectedHotel,

    selectedMealPlan,
    setSelectedMealPlan,

    quote,

    trip,

    hotelPrice,

    mealSupplement,

    totalPrice,

    generateQuote,

    copyQuote,

    generatePDF,
  };
}