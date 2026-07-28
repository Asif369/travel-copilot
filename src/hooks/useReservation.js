import { useState } from "react";

const initialReservation = {
  customerName: "",
  nationality: "",
  arrivalDate: "",
  departureDate: "",

  numberOfGuests: 2,
  numberOfNights: 1,

  season: "lowSeason",

  hotel: null,

  vehicle: null,

  activities: [],

  markupPercentage: 20,
};

export function useReservation() {
  const [reservation, setReservation] =
    useState(initialReservation);

  const updateReservation = (updates) => {
    setReservation((previous) => ({
      ...previous,
      ...updates,
    }));
  };

  const resetReservation = () => {
    setReservation(initialReservation);
  };

  return {
    reservation,

    updateReservation,

    resetReservation,
  };
}

export default useReservation;