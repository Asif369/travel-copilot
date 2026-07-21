import { createContext, useContext, useState } from "react";

const InquiryContext = createContext();

const initialInquiry = {
  // Customer
  customerName: "",
  email: "",
  phone: "",
  language: "",

  // Trip
  destination: "",
  startDate: "",
  endDate: "",
  duration: "",

  // Travelers
  adults: 0,
  children: 0,
  infants: 0,

  // Budget
  budget: "",

  // Preferences
  hotelPreference: "",
  mealPlan: "",
  transport: "",

  // AI Extraction
  interests: [],
  activities: [],
  specialRequests: [],

  // Generated Suggestions
  suggestedHotels: [],
  suggestedItineraries: [],
  suggestedActivities: [],

  // Selected Options
  selectedHotel: null,
  selectedItinerary: null,
  selectedMealPlan: null,

  // Raw Customer Email
  originalInquiry: "",

  // Internal Notes
  notes: "",
};

export function InquiryProvider({ children }) {
  const [inquiry, setInquiry] = useState(initialInquiry);

  const updateInquiry = (data) => {
    setInquiry((prev) => ({
      ...prev,
      ...data,
    }));
  };

  const resetInquiry = () => {
    setInquiry(initialInquiry);
  };

  return (
    <InquiryContext.Provider
      value={{
        inquiry,
        setInquiry,
        updateInquiry,
        resetInquiry,
      }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const context = useContext(InquiryContext);

  if (!context) {
    throw new Error(
      "useInquiry must be used inside InquiryProvider"
    );
  }

  return context;
}