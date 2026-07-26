import { findHotelRate } from "../../../../services/pricing/pricingEngine";

export default function RateDisplay({
  hotel,
}) {

  const rate = findHotelRate({
    hotelId: hotel.hotelId,
    board: hotel.board,
    roomType: hotel.roomType,
    occupancy: hotel.occupancy,
  });

  if (!rate) {
    return (
      <div className="field">
        <label>Room Rate</label>
        <p>No rate found</p>
      </div>
    );
  }

  return (
    <div className="field">

      <label>Room Rate</label>

      <p>
        {rate.currency} {rate.ratePerRoom}
        {" "}
        / room / night
      </p>

    </div>
  );
}