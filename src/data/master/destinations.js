const destinations = [
  {
    id: "muscat",

    name: "Muscat",

    country: "Oman",

    region: "Muscat Governorate",

    airport: "MCT",

    recommendedNights: 2,

    coordinates: {
      latitude: 23.588,
      longitude: 58.3829,
    },

    transport: {
      airportTransfer: true,
      intercity: true,
      cityTour: true,
      shuttle: false,
    },

    tags: [
      "Capital",
      "Culture",
      "Beach",
      "Shopping",
      "Family",
    ],

    active: true,
  },

  {
    id: "nizwa",

    name: "Nizwa",

    country: "Oman",

    region: "Ad Dakhiliyah",

    airport: null,

    recommendedNights: 1,

    coordinates: {
      latitude: 22.9333,
      longitude: 57.5333,
    },

    transport: {
      airportTransfer: false,
      intercity: true,
      cityTour: true,
      shuttle: false,
    },

    tags: [
      "History",
      "Fort",
      "Culture",
      "Souq",
    ],

    active: true,
  },

  {
    id: "jabal-akhdar",

    name: "Jabal Akhdar",

    country: "Oman",

    region: "Ad Dakhiliyah",

    airport: null,

    recommendedNights: 2,

    coordinates: {
      latitude: 23.0728,
      longitude: 57.665,
    },

    transport: {
      airportTransfer: false,
      intercity: true,
      cityTour: false,
      shuttle: true,
    },

    tags: [
      "Mountain",
      "Nature",
      "Luxury",
      "Hiking",
    ],

    active: true,
  },

  {
    id: "jabal-shams",

    name: "Jabal Shams",

    country: "Oman",

    region: "Ad Dakhiliyah",

    airport: null,

    recommendedNights: 1,

    coordinates: {
      latitude: 23.236,
      longitude: 57.202,
    },

    transport: {
      airportTransfer: false,
      intercity: true,
      cityTour: false,
      shuttle: true,
    },

    tags: [
      "Mountain",
      "Adventure",
      "Grand Canyon of Arabia",
    ],

    active: true,
  },

  {
    id: "wahiba-sands",

    name: "Wahiba Sands",

    country: "Oman",

    region: "Ash Sharqiyah",

    airport: null,

    recommendedNights: 1,

    coordinates: {
      latitude: 22.35,
      longitude: 58.8,
    },

    transport: {
      airportTransfer: false,
      intercity: true,
      cityTour: false,
      shuttle: true,
    },

    tags: [
      "Desert",
      "Camping",
      "Adventure",
    ],

    active: true,
  },

  {
    id: "sur",

    name: "Sur",

    country: "Oman",

    region: "Ash Sharqiyah",

    airport: null,

    recommendedNights: 1,

    coordinates: {
      latitude: 22.5667,
      longitude: 59.5289,
    },

    transport: {
      airportTransfer: false,
      intercity: true,
      cityTour: true,
      shuttle: false,
    },

    tags: [
      "Coast",
      "Dhow",
      "Beach",
    ],

    active: true,
  },

  {
    id: "ras-al-hadd",

    name: "Ras Al Hadd",

    country: "Oman",

    region: "Ash Sharqiyah",

    airport: null,

    recommendedNights: 1,

    coordinates: {
      latitude: 22.523,
      longitude: 59.798,
    },

    transport: {
      airportTransfer: false,
      intercity: true,
      cityTour: false,
      shuttle: false,
    },

    tags: [
      "Turtles",
      "Nature",
      "Beach",
    ],

    active: true,
  },
];

export default destinations;