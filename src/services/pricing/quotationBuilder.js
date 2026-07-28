import calculateQuotation from "./pricingEngine";

export function buildQuotation(reservation) {
  if (!reservation) {
    throw new Error("Reservation is required.");
  }

  const quotation = calculateQuotation({
    hotel: {
      hotelName: reservation.hotel.hotelName,
      roomType: reservation.hotel.roomType,
      rooms: reservation.hotel.rooms,
    },

    transport: {
      vehicleName: reservation.transport.vehicleName,
      service: reservation.transport.service,
    },

    attractions: reservation.attractions || [],

    numberOfGuests: reservation.numberOfGuests,

    numberOfNights: reservation.numberOfNights,

    season: reservation.season,

    markupPercentage:
      reservation.markupPercentage ?? 0,
  });

  return {
    reservation,

    pricing: quotation,

    generatedAt: new Date().toISOString(),
  };
}

export default buildQuotation;