class Quotation {
  constructor({
    hotelCost = 0,

    transportCost = 0,

    entranceFeeCost = 0,

    activityCost = 0,

    guideCost = 0,

    mealCost = 0,

    totalCost = 0,

    markup = 0,

    sellingPrice = 0,
  }) {
    this.hotelCost = hotelCost;

    this.transportCost = transportCost;

    this.entranceFeeCost = entranceFeeCost;

    this.activityCost = activityCost;

    this.guideCost = guideCost;

    this.mealCost = mealCost;

    this.totalCost = totalCost;

    this.markup = markup;

    this.sellingPrice = sellingPrice;
  }
}

export default Quotation;