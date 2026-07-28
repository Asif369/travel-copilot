import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

import CustomerForm from "../components/quote/CustomerForm";
import DestinationDisplay from "../components/quote/DestinationDisplay";
import HotelSelector from "../components/quote/HotelSelector";
import MealPlanSelector from "../components/quote/MealPlanSelector";
import ItinerarySelector from "../components/quote/ItinerarySelector";

import useQuoteBuilder from "../hooks/useQuoteBuilder";

export default function QuoteBuilder() {
  const {
    itineraries,

    customer,
    setCustomer,

    selectedTrip,
    setSelectedTrip,

    selectedHotel,
    setSelectedHotel,

    selectedMealPlan,
    setSelectedMealPlan,

    trip,

    quote,

    hotelPrice,
    mealSupplement,
    totalPrice,

    generateQuote,
    generatePDF,
    copyQuote,
  } = useQuoteBuilder();

  return (
    <PageLayout title="Quote Builder">

      <PageToolbar
        title="Quote Builder"
        subtitle="Create professional quotations in seconds."
        current="quote"
      />

      <ItinerarySelector
        itineraries={itineraries}
        selectedTrip={selectedTrip}
        setSelectedTrip={setSelectedTrip}
      />

      <CustomerForm
        customer={customer}
        setCustomer={setCustomer}
      />

      <DestinationDisplay trip={trip} />

      <HotelSelector
        trip={trip}
        selectedHotel={selectedHotel}
        setSelectedHotel={setSelectedHotel}
      />

      <MealPlanSelector
        trip={trip}
        selectedMealPlan={selectedMealPlan}
        setSelectedMealPlan={setSelectedMealPlan}
      />

      {/* ---------------- PRICE SUMMARY ---------------- */}

      {trip && (
        <div
          style={{
            marginTop: 30,
            background: "#fff",
            padding: 20,
            borderRadius: 12,
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h2>Price Summary</h2>

          <p>
            <strong>Hotel:</strong> USD {hotelPrice}
          </p>

          <p>
            <strong>Meal Supplement:</strong> USD {mealSupplement}
          </p>

          <hr />

          <h3>
            Total: USD {totalPrice} per person
          </h3>
        </div>
      )}

      {/* ---------------- ACTION BUTTONS ---------------- */}

      <div
        style={{
          display: "flex",
          gap: 15,
          marginTop: 30,
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={generateQuote}
          style={buttonStyle("#1976d2")}
        >
          Generate Quote
        </button>

        <button
          onClick={generatePDF}
          style={buttonStyle("#28a745")}
        >
          Download PDF
        </button>
      </div>

      {/* ---------------- GENERATED QUOTE ---------------- */}

      {quote && (
        <div
          style={{
            marginTop: 30,
            background: "#fff",
            padding: 20,
            borderRadius: 12,
            whiteSpace: "pre-wrap",
            boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Generated Quote</h3>

          <p>{quote}</p>

          <button
            onClick={copyQuote}
            style={buttonStyle("#ff9800")}
          >
            📋 Copy Quote
          </button>
        </div>
      )}

    </PageLayout>
  );
}

function buttonStyle(color) {
  return {
    padding: "14px 30px",
    border: "none",
    borderRadius: "8px",
    background: color,
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  };
}