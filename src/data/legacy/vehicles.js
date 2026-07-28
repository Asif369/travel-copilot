const vehicles = [
  {
    id: 1,
    name: "Sedan Car",
    category: "Sedan",
    maxPassengers: 3,

    pricing: {
      airportTransferOneWay: 18,
      intercityTransfer: 17,
    },
  },

  {
    id: 2,
    name: "4x4 Vehicle",
    category: "4x4",
    maxPassengers: 4,

    pricing: {
      airportTransferOneWay: 20,

      halfDayMuscatTour: {
        lowSeason: 50,
        highSeason: 55,
      },

      fullDayMuscatTour: 75,
      fullDayOutsideMuscat: 95,
      fullDayRoundTripOutsideMuscat: 85,

      intercityTransfer: 20,

      desertShuttle: 35,
      desertWadiBaniKhalidShuttle: 65,
      jabalAkhdarShuttle: 50,
      jabalShamsShuttle: 45,
      jabalShamsMisfahShuttle: 50,
    },
  },

  {
    id: 3,
    name: "Mini Van (Hiace)",
    category: "Mini Van",
    maxPassengers: 8,

    pricing: {
      airportTransferOneWay: 30,

      halfDayMuscatTour: {
        lowSeason: 65,
        highSeason: 70,
      },

      fullDayMuscatTour: 85,
      fullDayOutsideMuscat: 100,
      fullDayRoundTripOutsideMuscat: 95,

      intercityTransfer: 25,
    },
  },

  {
    id: 4,
    name: "Mini Bus (Coaster)",
    category: "Mini Bus",
    maxPassengers: 15,

    pricing: {
      airportTransferOneWay: 45,

      halfDayMuscatTour: {
        lowSeason: 80,
        highSeason: 85,
      },

      fullDayMuscatTour: 95,
      fullDayOutsideMuscat: 110,
      fullDayRoundTripOutsideMuscat: 100,

      intercityTransfer: 40,
    },
  },

  {
    id: 5,
    name: "Coach Bus",
    category: "Coach",
    maxPassengers: [35, 45, 48],

    pricing: {
      airportTransferOneWay: 60,

      halfDayMuscatTour: {
        lowSeason: 100,
        highSeason: 110,
      },

      fullDayMuscatTour: 120,
      fullDayOutsideMuscat: 140,
      fullDayRoundTripOutsideMuscat: 125,

      intercityTransfer: 60,
    },
  },
];

export default vehicles;