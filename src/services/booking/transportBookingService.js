export function createTransportBooking({
  vehicle,
  service,
  pickup,
  dropoff,
  date,
}) {
  return {
    vehicle,

    service,

    pickup,

    dropoff,

    date,

    status: "Pending",
  };
}

export default createTransportBooking;