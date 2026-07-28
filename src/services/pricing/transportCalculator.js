import vehicles from "../../data/legacy/vehicles";

const getVehicle = (vehicleName) => {
  return vehicles.find((vehicle) => vehicle.name === vehicleName);
};

export const calculateTransportCost = ({
  vehicleName,
  service,
  season = "lowSeason",
}) => {
  const vehicle = getVehicle(vehicleName);

  if (!vehicle) {
    throw new Error(`Vehicle "${vehicleName}" not found.`);
  }

  const pricing = vehicle.pricing;

  switch (service) {
    case "airportTransfer":
      return pricing.airportTransferOneWay ?? 0;

    case "halfDayMuscatTour":
      if (typeof pricing.halfDayMuscatTour === "object") {
        return pricing.halfDayMuscatTour[season] ?? 0;
      }
      return pricing.halfDayMuscatTour ?? 0;

    case "fullDayMuscatTour":
      return pricing.fullDayMuscatTour ?? 0;

    case "fullDayOutsideMuscat":
      return pricing.fullDayOutsideMuscat ?? 0;

    case "fullDayRoundTripOutsideMuscat":
      return pricing.fullDayRoundTripOutsideMuscat ?? 0;

    case "intercityTransfer":
      return pricing.intercityTransfer ?? 0;

    case "desertShuttle":
      return pricing.desertShuttle ?? 0;

    case "wadiBaniKhalidShuttle":
      return pricing.desertWadiBaniKhalidShuttle ?? 0;

    case "jabalAkhdarShuttle":
      return pricing.jabalAkhdarShuttle ?? 0;

    case "jabalShamsShuttle":
      return pricing.jabalShamsShuttle ?? 0;

    case "jabalShamsMisfahShuttle":
      return pricing.jabalShamsMisfahShuttle ?? 0;

    default:
      return 0;
  }
};

export default calculateTransportCost;