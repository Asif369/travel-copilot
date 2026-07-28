import vehicles from "../../data/legacy/vehicles";

export function recommendVehicle(numberOfPassengers) {
  if (!numberOfPassengers || numberOfPassengers <= 0) {
    throw new Error("Invalid passenger count.");
  }

  const availableVehicles = vehicles.filter((vehicle) => {
    if (Array.isArray(vehicle.maxPassengers)) {
      return vehicle.maxPassengers.some(
        (capacity) => capacity >= numberOfPassengers
      );
    }

    return vehicle.maxPassengers >= numberOfPassengers;
  });

  availableVehicles.sort((a, b) => {
    const capacityA = Array.isArray(a.maxPassengers)
      ? Math.min(...a.maxPassengers)
      : a.maxPassengers;

    const capacityB = Array.isArray(b.maxPassengers)
      ? Math.min(...b.maxPassengers)
      : b.maxPassengers;

    return capacityA - capacityB;
  });

  return availableVehicles;
}

export default recommendVehicle;