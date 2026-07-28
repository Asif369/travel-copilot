const sampleDocument = {
  customer: {
    id: "CUS001",

    title: "Mr.",

    firstName: "John",

    lastName: "Smith",

    nationality: "United Kingdom",

    email: "john@example.com",

    phone: "+44 700000000",

    adults: 2,

    children: 0,

    infants: 0,
  },

  trip: {
    packageName: "7 Days Salalah February 2027",

    destination: "Oman",

    arrivalDate: "2027-02-10",

    departureDate: "2027-02-16",

    days: 7,

    nights: 6,

    language: "English",

    quotationNo: "QT-291999",

    quotationDate: "2026-07-22",

    reservationStatus: "Draft",

    salesPerson: "Asif",
  },

  accommodation: [
    {
      id: 1,

      hotelId: "MUS001",

      hotelName: "Crowne Plaza Muscat",

      city: "Muscat",

      checkIn: "2027-02-10",

      checkOut: "2027-02-16",

      roomType: "Deluxe Room",

      board: "BB",

      occupancy: "Double",

      rooms: 1,

      adults: 2,

      children: 0,

      infants: 0,

      nights: 6,

      rateId: "",

      remarks: "",
    },
  ],

  itinerary: [
    {
      id: 1,

      day: 1,

      title: "Arrival in Salalah",

      description:
        "Arrival in Salalah. Meet and greet followed by transfer to the hotel.",

      meals: "",

      overnight: "",

      notes: "",
    },
  ],

  pricing: {
    currency: "USD",

    priceType: "Per Person",

    adults: 850,

    children: 650,

    infants: 150,

    singleSupplement: 250,

    discount: 0,

    tax: 0,

    grandTotal: 1700,

    validity: "2026-12-31",
  },

  inclusions: [
    {
      id: 1,
      text: "Meet & Assist at Muscat International Airport",
    },
    {
      id: 2,
      text: "06 Nights Accommodation",
    },
    {
      id: 3,
      text: "Daily Breakfast",
    },
  ],

  exclusions: [
    {
      id: 1,
      text: "International & Domestic Airfare",
    },
    {
      id: 2,
      text: "Oman Visa Charges",
    },
    {
      id: 3,
      text: "Personal Expenses",
    },
    {
      id: 4,
      text: "Travel Insurance",
    },
    {
      id: 5,
      text: "Tips & Gratuities",
    },
  ],

  importantNotes: [
    {
      id: 1,
      text: "Hotel check-in starts from 14:00 and check-out is at 12:00.",
    },
    {
      id: 2,
      text: "Passport must be valid for at least six months from the travel date.",
    },
    {
      id: 3,
      text: "All services are subject to availability at the time of confirmation.",
    },
  ],

  termsAndConditions: [
  {
    id: 1,
    text: "All bookings are subject to availability at the time of confirmation.",
  },
  {
    id: 2,
    text: "A valid passport with at least six months validity is required.",
  },
  {
    id: 3,
    text: "Any amendment after confirmation may incur additional charges.",
  },
],
};

export default sampleDocument;