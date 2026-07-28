export function createActivityBooking({
  activity,
  date,
  passengers,
}) {
  return {
    activity,

    date,

    passengers,

    status: "Pending",
  };
}

export default createActivityBooking;