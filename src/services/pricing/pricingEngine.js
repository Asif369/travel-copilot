import calculateHotelCost from "./hotelCalculator";
import calculateTransportCost from "./transportCalculator";
import entranceFees from "../../data/legacy/entranceFees";

function calculateEntranceFees(selectedAttractions = [], pax = 1) {
  let total = 0;

  selectedAttractions.forEach((attractionName) => {
    const attraction = entranceFees.find(
      (item) => item.name === attractionName
    );

    if (!attraction) return;

    let price = attraction.price;

    if (
      attraction.groupPrice &&
      pax > 10
    ) {
      price = attraction.groupPrice;
    }

    total += price * pax;
  });

  return total;
}

function calculateMarkup(cost, markupPercentage = 0) {
  return (cost * markupPercentage) / 100;
}

export function calculateQuotation({
  hotel,
  transport,
  attractions = [],
  numberOfNights = 1,
  numberOfGuests = 2,
  season = "lowSeason",
  markupPercentage = 0,
}) {
  // ------------------------
  // HOTEL
  // ------------------------

  const hotelCost = calculateHotelCost({
    hotelName: hotel.hotelName,
    roomType: hotel.roomType,
    season,
    nights: numberOfNights,
    rooms: hotel.rooms,
  });

  // ------------------------
  // TRANSPORT
  // ------------------------

  const transportCost = calculateTransportCost({
    vehicleName: transport.vehicleName,
    service: transport.service,
    season,
  });

  // ------------------------
  // ENTRANCE FEES
  // ------------------------

  const entranceFeeCost = calculateEntranceFees(
    attractions,
    numberOfGuests
  );

  // ------------------------
  // TOTAL COST
  // ------------------------

  const totalCost =
    hotelCost +
    transportCost +
    entranceFeeCost;

  const markup =
    calculateMarkup(
      totalCost,
      markupPercentage
    );

  const sellingPrice =
    totalCost + markup;

  return {
    hotelCost,

    transportCost,

    entranceFeeCost,

    totalCost,

    markup,

    sellingPrice,
  };
}
export function findHotelRate() {
  return null;
}
export default calculateQuotation;