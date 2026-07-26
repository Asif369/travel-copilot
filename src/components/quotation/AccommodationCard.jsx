import KeyValueTable from "./KeyValueTable";

import hotels from "../../data/hotels";

import { findHotelRate } from "../../services/pricing/pricingEngine";

export default function AccommodationCard({
  document,
}) {
  const accommodation = document.accommodation[0];

  const selectedHotel = hotels.find(
    (hotel) => hotel.id === accommodation.hotelId
  );

  const rate = findHotelRate({
    hotelId: accommodation.hotelId,
    board: accommodation.board,
    roomType: accommodation.roomType,
    occupancy: accommodation.occupancy,
  });

  const rows = [
    {
      label: "Hotel",
      value: selectedHotel?.name || "-",
    },

    {
      label: "Room Type",
      value: accommodation.roomType || "-",
    },

    {
      label: "Meal Plan",
      value: accommodation.board || "-",
    },

    {
      label: "Occupancy",
      value: accommodation.occupancy || "-",
    },

    {
      label: "Room Rate",
      value: rate
        ? `${rate.currency} ${rate.ratePerRoom} / room / night`
        : "-",
    },
  ];

  return (
    <section className="quotation-section">
      <h2>ACCOMMODATION</h2>

      <KeyValueTable rows={rows} />
    </section>
  );
}