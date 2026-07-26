import hotelRates from "../../data/hotelRates";

export function findHotelRate({
  hotelId,
  board,
  roomType,
  occupancy,
  season = "Low",
  year = 2026,
}) {
  return hotelRates.find((rate) => {
    return (
      rate.hotelId === hotelId &&
      rate.board === board &&
      rate.roomType === roomType &&
      rate.occupancy === occupancy &&
      rate.season === season &&
      rate.year === year
    );
  });
}