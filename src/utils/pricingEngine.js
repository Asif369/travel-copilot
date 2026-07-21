import hotelRates from "../data/hotelRates";

export function getHotelRate(hotelId, season, board, roomType) {
  return hotelRates.find(
    (rate) =>
      rate.hotelId === hotelId &&
      rate.season === season &&
      rate.board === board &&
      rate.roomType === roomType
  );
}
console.log(
  getHotelRate(
    "MUS001",
    "Low",
    "BB",
    "Standard"
  )
);