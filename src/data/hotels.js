const hotels = [

  {
    id: "MUS001",

    name: "Al Bustan Palace",

    destinationId: "DEST001",

    city: "Muscat",

    area: "Al Bustan",

    stars: 5,

    category: "Luxury",

    meals: ["BB", "HB", "FB"],

    roomTypes: [
      "Deluxe",
      "Premium",
      "Suite"
    ],

    checkIn: "14:00",

    checkOut: "12:00",

    supplierId: "SUP001"
  },

  {
    id: "MUS002",

    name: "Shangri-La Barr Al Jissah",

    destinationId: "DEST001",

    city: "Muscat",

    area: "Barr Al Jissah",

    stars: 5,

    category: "Luxury",

   meals: [
    "BB",
    "HB",
    "FB",
    "AI"
],

    roomTypes: [
      "Deluxe",
      "Family Room",
      "Suite"
    ],

    checkIn: "15:00",

    checkOut: "12:00",

    supplierId: "SUP002"
  }

];

export default hotels;