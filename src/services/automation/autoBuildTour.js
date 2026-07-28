import recommendVehicle from "../pricing/recommendVehicle";
import buildTripPlan from "../planner/tripPlanner";
import hotels from "../../data/v2/hotels";

export function autoBuildTour({
  guests,
  cities,
  hotelStars,
}) {
  // Vehicle recommendation
  const vehicles = recommendVehicle(guests);

  // Build itinerary
  const itinerary = buildTripPlan({
    cities,
  });

  // Hotel recommendation
  const recommendedHotels = cities.map((city) => {
    return (
      hotels.find((hotel) => {
        const cityMatch =
          hotel.city
            ?.toLowerCase()
            .includes(city.toLowerCase());

        const starMatch =
          !hotelStars ||
          hotel.stars === hotelStars;

        return cityMatch && starMatch;
      }) || null
    );
  });

  return {
    itinerary,
    vehicle: vehicles[0] || null,
    hotels: recommendedHotels,
  };
}

export default autoBuildTour;