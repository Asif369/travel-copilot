/**
 * ============================================================================
 * TravelOS - Master Hotel Database
 * Region: Muscat
 * Source: CONTRACT HOTEL RATE 2026-2027
 * ============================================================================
 */

const hotels = [
  {
    id: "centara-hotel-muscat",
    name: "Centara Hotel",
    area: "Muscat",
    stars: 4,

    notes: "",

    rooms: [
      {
        category: "Deluxe",

        pricing: {
          lowSeason: {
            bb: 24,
            hbAddon: 7,
            fbAddon: 12,
          },

          highSeason: {
            bb: 27,
            hbAddon: 7,
            fbAddon: 12,
          },
        },
      },
    ],
  },

  {
    id: "al-murooj-grand-muscat",
    name: "Al Murooj Grand",
    area: "Muscat",
    stars: 4,

    notes: "",

    rooms: [
      {
        category: "Deluxe",

        pricing: {
          lowSeason: {
            bb: {
              single: 23,
              double: 26,
            },

            hbAddon: 5,
            fbAddon: 5,
          },

          highSeason: {
            bb: {
              single: 23,
              double: 26,
            },

            hbAddon: 5,
            fbAddon: 5,
          },
        },
      },
    ],
  },

  {
    id: "radisson-blu-muscat",
    name: "Radisson Blu",
    area: "Muscat",
    stars: 4,

    notes: "",

    rooms: [
      {
        category: "Superior",

        pricing: {
          lowSeason: {
            bb: {
              single: 30,
              double: 32,
            },

            hbAddon: 14,
            fbAddon: 14,
          },

          highSeason: {
            bb: {
              single: 36,
              double: 41,
            },

            hbAddon: 14,
            fbAddon: 14,
          },
        },
      },
    ],
  },

  {
    id: "crowne-plaza-qurum",
    name: "Crowne Plaza Qurum",
    area: "Muscat",
    stars: 4,

    notes: "",

    rooms: [
      {
        category: "City View",

        pricing: {
          lowSeason: {
            bb: 75,

            hbAddon: 15,

            fbAddon: 28,
          },

          highSeason: {
            bb: 105,

            hbAddon: 17,

            fbAddon: 32,
          },
        },
      },
    ],
  },

  {
    id: "sheraton-ruwi",
    name: "Sheraton Ruwi",
    area: "Muscat",
    stars: 5,

    notes:
      "Peak season surcharge: +15 OMR per room from 24 Dec to 05 Jan 2027.",

    rooms: [
      {
        category: "Deluxe",

        pricing: {
          lowSeason: {
            bb: 75,

            hbAddon: 15,

            fbAddon: 15,
          },

          highSeason: {
            bb: 75,

            hbAddon: 15,

            fbAddon: 15,

            peakSeasonExtraPerRoom: 15,
          },
        },
      },
    ],
  },
,

  // ==========================================================================
  // NIZWA
  // ==========================================================================

  {
    id: "intercity-nizwa",
    name: "Intercity Nizwa",
    area: "Nizwa",
    stars: 4,

    notes: "Always Check EBO",

    rooms: [
      {
        category: "Standard",

        pricing: {
          lowSeason: {
            bb: {
              single: 40,
              double: 45,
            },

            hbAddon: 10,
            fbAddon: 20,
          },

          highSeason: {
            bb: {
              single: 50,
              double: 58,
            },

            hbAddon: 10,
            fbAddon: 20,
          },
        },
      },
    ],
  },

  {
    id: "omani-guest-house",
    name: "The Omani Guest House",
    area: "Nizwa",
    stars: 3,

    notes: "",

    rooms: [
      {
        category: "Double Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 35,
              double: 40,
            },

            hbAddon: null,
            fbAddon: null,
          },

          highSeason: {
            bb: 36,

            hbAddon: null,
            fbAddon: null,
          },
        },
      },
    ],
  },

  {
    id: "swissbel-hotel-nizwa",
    name: "Swiss-Belhotel Nizwa",
    area: "Nizwa",
    stars: 4,

    notes: "",

    rooms: [
      {
        category: "Superior",

        pricing: {
          lowSeason: {
            bb: {
              single: 35,
              double: 45,
            },

            hbAddon: 10,
            fbAddon: 20,
          },

          highSeason: {
            bb: {
              single: 62,
              double: 72,
            },

            hbAddon: 10,
            fbAddon: 20,
          },
        },
      },
    ],
  },

  // ==========================================================================
  // JABAL AKHDAR
  // ==========================================================================

  {
    id: "dusitd2-naseem-resort",
    name: "DusitD2 Naseem Resort",
    area: "Jabal Akhdar",
    stars: 5,

    notes: "Always Check EBO",

    rooms: [
      {
        category: "Deluxe",

        pricing: {
          lowSeason: {
            bb: {
              single: 70,
              double: 75,
            },

            hbAddon: 15,
            fbAddon: 15,
          },

          highSeason: {
            bb: {
              single: 70,
              double: 75,
            },

            hbAddon: 15,
            fbAddon: 15,
          },
        },
      },
    ],
  },

  {
    id: "indigo-jabal-akhdar",
    name: "Indigo by IHG",
    area: "Jabal Akhdar",
    stars: 5,

    notes: "Always Check EBO",

    rooms: [
      {
        category: "Standard Neighborhood",

        pricing: {
          lowSeason: {
            bb: 135,

            hbAddon: 20,

            fbAddon: 20,
          },

          highSeason: {
            bb: 180,

            hbAddon: 20,

            fbAddon: 20,
          },
        },
      },
    ],
  },

  {
    id: "green-view-hotel",
    name: "Green View Hotel",
    area: "Jabal Akhdar",
    stars: 2,

    notes: "Guide Room Available",

    rooms: [
      {
        category: "Deluxe",

        pricing: {
          lowSeason: {
            bb: {
              single: 20,
              double: 22,
            },

            hbAddon: null,
            fbAddon: null,
          },

          highSeason: {
            bb: {
              single: 23,
              double: 25,
            },

            hbAddon: null,
            fbAddon: null,
          },
        },
      },
    ],
  },

  {
    id: "sama-heights-resort",
    name: "Sama Heights Resort",
    area: "Jabal Shams",
    stars: 3,

    notes: "",

    rooms: [
      {
        category: "Standard Chalet",

        pricing: {
          lowSeason: {
            bb: {
              single: 39,
              double: 51,
            },
          },

          highSeason: {
            bb: {
              single: 51,
              double: 62,
            },
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 22,
              double: 34,
            },
          },

          highSeason: {
            bb: {
              single: 34,
              double: 45,
            },
          },
        },
      },
    ],
  },

  {
    id: "jabal-shams-resort",
    name: "Jabal Shams Resort",
    area: "Jabal Shams",
    stars: 3,

    notes: "Rate Includes Half Board",

    rooms: [
      {
        category: "Sunset Chalet",

        pricing: {
          lowSeason: {
            bb: {
              single: 36,
              double: 44,
            },
          },

          highSeason: {
            bb: {
              single: 50,
              double: 56,
            },
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 25,
              double: 35,
            },
          },

          highSeason: {
            bb: {
              single: 25,
              double: 35,
            },
          },
        },
      },
    ],
  }
  ,

  // ==========================================================================
  // WAHIBA SANDS
  // ==========================================================================

  {
    id: "1000-night-camp",
    name: "1000 Night Camp",
    area: "Wahiba Sands",
    stars: 3,

    notes: "Guide room available",

    rooms: [
      {
        category: "Premium Tent",

        pricing: {
          lowSeason: {
            bb: 90,
            hbAddon: 12,
            fbAddon: 12,
          },

          highSeason: {
            bb: 110,
            hbAddon: 12,
            fbAddon: 12,
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 42,
              double: 17,
              triple: 17,
            },

            hbAddon: 5,
            fbAddon: 5,
          },

          highSeason: {
            bb: {
              single: 42,
              double: 17,
              triple: 17,
            },

            hbAddon: 5,
            fbAddon: 5,
          },
        },
      },
    ],
  },

  {
    id: "desert-night-camp",
    name: "Desert Night Camp",
    area: "Wahiba Sands",
    stars: 4,

    notes: "Half Board Included",

    rooms: [
      {
        category: "Deluxe Room",

        pricing: {
          lowSeason: {
            bb: 55,
            hbIncluded: true,
          },

          highSeason: {
            bb: 99,
            hbIncluded: true,
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 30,
              double: 50,
              triple: 17,
            },
          },

          highSeason: {
            bb: {
              single: 30,
              double: 50,
              triple: 17,
            },
          },
        },
      },
    ],
  },

  {
    id: "safari-desert-camp",
    name: "Safari Desert Camp",
    area: "Wahiba Sands",
    stars: 3,

    notes: "Half Board Included",

    rooms: [
      {
        category: "Deluxe Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 35,
              double: 40,
            },

            hbIncluded: true,
          },

          highSeason: {
            bb: {
              single: 45,
              double: 55,
            },

            hbIncluded: true,
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 30,
              double: 40,
            },
          },

          highSeason: {
            bb: {
              single: 30,
              double: 40,
            },
          },
        },
      },
    ],
  },

  // ==========================================================================
  // SUR / RAS AL HADD
  // ==========================================================================

  {
    id: "ras-al-jinz-turtle-reserve",
    name: "Ras Al Jinz Turtle Reserve",
    area: "Ras Al Hadd",
    stars: 3,

    notes: "",

    rooms: [
      {
        category: "Carapace Room",

        pricing: {
          lowSeason: {
            bb: 50,
            hbAddon: 8,
          },

          highSeason: {
            bb: 60,
            hbAddon: 8,
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: 50,
            hbAddon: 8,
          },

          highSeason: {
            bb: 50,
            hbAddon: 8,
          },
        },
      },
    ],
  },

  {
    id: "turtle-beach-resort",
    name: "Turtle Beach Resort",
    area: "Ras Al Hadd",
    stars: 3,

    notes: "Half Board Included",

    rooms: [
      {
        category: "Hamoor Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 42,
              double: 60.6,
            },

            hbIncluded: true,
          },

          highSeason: {
            bb: {
              single: 57.5,
              double: 71,
            },

            hbIncluded: true,
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 25,
            },
          },

          highSeason: {
            bb: {
              single: 25,
            },
          },
        },
      },
    ],
  },

  {
    id: "sama-ras-al-jinz-ecolodge",
    name: "Sama Ras Al Jinz Ecolodge",
    area: "Ras Al Hadd",
    stars: 3,

    notes: "",

    rooms: [
      {
        category: "Standard Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 35,
              double: 45,
            },

            hbAddon: 8,
          },

          highSeason: {
            bb: {
              single: 45,
              double: 55,
            },

            hbAddon: 8,
          },
        },
      },

      {
        category: "Guide Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 34,
            },
          },

          highSeason: {
            bb: {
              single: 34,
            },
          },
        },
      },
    ],
  },

  {
    id: "best-western-sur-plaza",
    name: "Best Western Sur Plaza",
    area: "Sur",
    stars: 4,

    notes: "",

    rooms: [
      {
        category: "Superior Room",

        pricing: {
          lowSeason: {
            bb: {
              single: 30,
              double: 35,
            },

            hbAddon: 10,
            fbAddon: 11,
          },

          highSeason: {
            bb: {
              single: 35,
              double: 40,
            },

            hbAddon: 10,
            fbAddon: 11,
          },
        },
      },
    ],
  }
  ];

export default hotels;