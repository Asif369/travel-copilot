export function createHotelBooking({
  hotel,
  roomType,
  occupancy,
  rooms,
  checkIn,
  checkOut,
}) {
  return {
    hotel,

    roomType,

    occupancy,

    rooms,

    checkIn,

    checkOut,

    status: "Pending",
  };
}

export default createHotelBooking;