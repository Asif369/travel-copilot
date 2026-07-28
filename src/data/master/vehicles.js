const vehicles = [
  {
    id: "sedan",

    name: "Sedan",

    category: "Car",

    supplier: "Default",

    passengers: {
      recommended: 2,
      maximum: 3,
    },

    luggage: {
      cabin: 2,
      large: 2,
    },

    features: {
      airConditioned: true,
      driverIncluded: true,
      multilingualDriver: false,
      wifi: false,
      bottledWater: false,
      offRoad: false,
    },

    availability: {
      active: true,
      onlineBooking: true,
    },
  },

  {
    id: "4x4",

    name: "4x4",

    category: "SUV",

    supplier: "Default",

    passengers: {
      recommended: 4,
      maximum: 4,
    },

    luggage: {
      cabin: 4,
      large: 4,
    },

    features: {
      airConditioned: true,
      driverIncluded: true,
      multilingualDriver: false,
      wifi: false,
      bottledWater: false,
      offRoad: true,
    },

    availability: {
      active: true,
      onlineBooking: true,
    },
  },

  {
    id: "hiace",

    name: "Toyota Hiace",

    category: "Van",

    supplier: "Default",

    passengers: {
      recommended: 8,
      maximum: 9,
    },

    luggage: {
      cabin: 8,
      large: 8,
    },

    features: {
      airConditioned: true,
      driverIncluded: true,
      multilingualDriver: false,
      wifi: false,
      bottledWater: false,
      offRoad: false,
    },

    availability: {
      active: true,
      onlineBooking: true,
    },
  },

  {
    id: "coaster",

    name: "Toyota Coaster",

    category: "Mini Bus",

    supplier: "Default",

    passengers: {
      recommended: 18,
      maximum: 20,
    },

    luggage: {
      cabin: 20,
      large: 20,
    },

    features: {
      airConditioned: true,
      driverIncluded: true,
      multilingualDriver: false,
      wifi: false,
      bottledWater: false,
      offRoad: false,
    },

    availability: {
      active: true,
      onlineBooking: true,
    },
  },

  {
    id: "coach",

    name: "Coach",

    category: "Bus",

    supplier: "Default",

    passengers: {
      recommended: 40,
      maximum: 50,
    },

    luggage: {
      cabin: 50,
      large: 50,
    },

    features: {
      airConditioned: true,
      driverIncluded: true,
      multilingualDriver: false,
      wifi: false,
      bottledWater: false,
      offRoad: false,
    },

    availability: {
      active: true,
      onlineBooking: true,
    },
  },
];

export default vehicles;