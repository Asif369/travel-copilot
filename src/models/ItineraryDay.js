class ItineraryDay {
  constructor({
    day = 1,

    city = "",

    hotel = "",

    activities = [],
  }) {
    this.day = day;

    this.city = city;

    this.hotel = hotel;

    this.activities = activities;
  }
}

export default ItineraryDay;