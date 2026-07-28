class Reservation {
  constructor({
    id = null,

    customerName = "",

    arrivalDate = null,

    departureDate = null,

    season = "lowSeason",

    numberOfGuests = 1,

    numberOfNights = 1,

    hotel = {},

    transport = {},

    itinerary = [],

    attractions = [],

    meals = [],

    guide = null,

    markupPercentage = 0,
  }) {
    this.id = id;

    this.customerName = customerName;

    this.arrivalDate = arrivalDate;

    this.departureDate = departureDate;

    this.season = season;

    this.numberOfGuests = numberOfGuests;

    this.numberOfNights = numberOfNights;

    this.hotel = hotel;

    this.transport = transport;

    this.itinerary = itinerary;

    this.attractions = attractions;

    this.meals = meals;

    this.guide = guide;

    this.markupPercentage = markupPercentage;
  }
}

export default Reservation;