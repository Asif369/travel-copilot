const transportCatalog = [

  // ============================================================
  // AIRPORT TRANSFERS
  // ============================================================

  {
    id: "airport-transfer",

    name: "Airport Transfer",

    category: "Airport",

    pricing: {

      sedan: 18,

      "4x4": 20,

      hiace: 30,

      coaster: 45,

      coach: 60
    },

    options: {

      oneWay: true,

      roundTrip: true,

      meetAndGreet: true
    }
  },

  // ============================================================
  // MUSCAT HALF DAY TOUR
  // ============================================================

  {
    id: "muscat-half-day",

    name: "Muscat Half Day Tour",

    category: "City Tour",

    pricing: {

      sedan: null,

      "4x4": {

        lowSeason: 50,

        highSeason: 55
      },

      hiace: {

        lowSeason: 65,

        highSeason: 70
      },

      coaster: {

        lowSeason: 80,

        highSeason: 85
      },

      coach: {

        lowSeason: 100,

        highSeason: 110
      }
    }
  },

  // ============================================================
  // MUSCAT FULL DAY
  // ============================================================

  {
    id: "muscat-full-day",

    name: "Muscat Full Day Tour",

    category: "City Tour",

    pricing: {

      sedan: null,

      "4x4": 75,

      hiace: 85,

      coaster: 95,

      coach: 120
    }
  },

  // ============================================================
  // OUTSIDE MUSCAT
  // ============================================================

  {
    id: "outside-muscat-full-day",

    name: "Outside Muscat Full Day",

    category: "Full Day",

    pricing: {

      sedan: null,

      "4x4": 95,

      hiace: 100,

      coaster: 110,

      coach: 140
    }
  },

  {
    id: "outside-muscat-round-trip",

    name: "Outside Muscat Round Trip",

    category: "Round Trip",

    pricing: {

      sedan: null,

      "4x4": 85,

      hiace: 95,

      coaster: 100,

      coach: 125
    }
  },

  // ============================================================
  // INTERCITY
  // ============================================================

  {
    id: "intercity-transfer",

    name: "Intercity Transfer",

    category: "Transfer",

    pricing: {

      sedan: 17,

      "4x4": 20,

      hiace: 25,

      coaster: 40,

      coach: 60
    }
  },

  // ============================================================
  // SHUTTLES
  // ============================================================

  {
    id: "desert-shuttle",

    name: "Desert Shuttle",

    category: "Shuttle",

    pricing: {

      sedan: null,

      "4x4": 35,

      hiace: null,

      coaster: null,

      coach: null
    }
  },

  {
    id: "wadi-bani-khalid-shuttle",

    name: "Desert + Wadi Bani Khalid Shuttle",

    category: "Shuttle",

    pricing: {

      sedan: null,

      "4x4": 65,

      hiace: null,

      coaster: null,

      coach: null
    }
  },

  {
    id: "jabal-akhdar-shuttle",

    name: "Jabal Akhdar Shuttle",

    category: "Mountain Shuttle",

    pricing: {

      sedan: null,

      "4x4": 50,

      hiace: null,

      coaster: null,

      coach: null
    }
  },

  {
    id: "jabal-shams-shuttle",

    name: "Jabal Shams Shuttle",

    category: "Mountain Shuttle",

    pricing: {

      sedan: null,

      "4x4": 45,

      hiace: null,

      coaster: null,

      coach: null
    }
  },

  {
    id: "jabal-shams-misfah-shuttle",

    name: "Jabal Shams + Misfah Shuttle",

    category: "Mountain Shuttle",

    pricing: {

      sedan: null,

      "4x4": 50,

      hiace: null,

      coaster: null,

      coach: null
    }
  }

];

export default transportCatalog;