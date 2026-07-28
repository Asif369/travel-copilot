class HotelStay {
  constructor({
    hotelName = "",

    roomType = "",

    rooms = 1,

    checkIn = null,

    checkOut = null,
  }) {
    this.hotelName = hotelName;

    this.roomType = roomType;

    this.rooms = rooms;

    this.checkIn = checkIn;

    this.checkOut = checkOut;
  }
}

export default HotelStay;