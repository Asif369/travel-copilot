const activities = [
  {
    id: "sultan-qaboos-grand-mosque",

    name: "Sultan Qaboos Grand Mosque",

    destinationId: "muscat",

    category: "Religious",

    duration: {
      hours: 2,
    },

    transportRequired: false,

    ticket: {
      required: false,
      price: 0,
    },

    recommendedTime: "Morning",

    difficulty: "Easy",

    tags: [
      "Architecture",
      "Culture",
      "Photography",
    ],

    active: true,
  },

  {
    id: "muttrah-souq",

    name: "Muttrah Souq",

    destinationId: "muscat",

    category: "Shopping",

    duration: {
      hours: 2,
    },

    transportRequired: false,

    ticket: {
      required: false,
      price: 0,
    },

    recommendedTime: "Evening",

    difficulty: "Easy",

    tags: [
      "Shopping",
      "Culture",
      "Food",
    ],

    active: true,
  },

  {
    id: "royal-opera-house",

    name: "Royal Opera House",

    destinationId: "muscat",

    category: "Culture",

    duration: {
      hours: 2,
    },

    transportRequired: false,

    ticket: {
      required: true,
      price: null,
    },

    recommendedTime: "Evening",

    difficulty: "Easy",

    tags: [
      "Music",
      "Architecture",
      "Culture",
    ],

    active: true,
  },

  {
    id: "nizwa-fort",

    name: "Nizwa Fort",

    destinationId: "nizwa",

    category: "Historical",

    duration: {
      hours: 2,
    },

    transportRequired: true,

    ticket: {
      required: true,
      price: null,
    },

    recommendedTime: "Morning",

    difficulty: "Easy",

    tags: [
      "History",
      "Fort",
      "Photography",
    ],

    active: true,
  },

  {
    id: "wahiba-desert-camp",

    name: "Wahiba Desert Experience",

    destinationId: "wahiba-sands",

    category: "Adventure",

    duration: {
      hours: 24,
    },

    transportRequired: true,

    ticket: {
      required: false,
      price: null,
    },

    recommendedTime: "Afternoon",

    difficulty: "Moderate",

    tags: [
      "Desert",
      "Camping",
      "Sunset",
    ],

    active: true,
  },

  {
    id: "ras-al-hadd-turtle-reserve",

    name: "Ras Al Hadd Turtle Reserve",

    destinationId: "ras-al-hadd",

    category: "Nature",

    duration: {
      hours: 2,
    },

    transportRequired: true,

    ticket: {
      required: true,
      price: null,
    },

    recommendedTime: "Night",

    difficulty: "Easy",

    tags: [
      "Wildlife",
      "Nature",
      "Family",
    ],

    active: true,
  },
];

export default activities;