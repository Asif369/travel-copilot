const CITY_ACTIVITIES = {
  Muscat: [
    "National Museum",
    "Bait Al Zubair Museum",
    "Royal Opera House",
    "Mutrah Fort",
  ],

  Nizwa: [
    "Nizwa Fort",
    "Jabreen Castle",
    "Bahla Fort",
    "Al Hamra Museum (Bait Al Safa)",
  ],

  Sur: [
    "Sur Dhow",
    "Turtle Watch",
  ],

  WadiShab: [
    "Wadi Shab Boat",
  ],

  Nakhal: [
    "Nakhal Fort",
  ],

  Rustaq: [
    "Rustaq Fort",
  ],
};

export function buildTripPlan({
  cities = [],
}) {
  const itinerary = [];

  cities.forEach((city, index) => {
    itinerary.push({
      day: index + 1,

      city,

      attractions: CITY_ACTIVITIES[city] || [],
    });
  });

  return itinerary;
}

export default buildTripPlan;