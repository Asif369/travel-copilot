class Activity {
  constructor({
    name = "",

    category = "",

    price = 0,

    optional = false,
  }) {
    this.name = name;

    this.category = category;

    this.price = price;

    this.optional = optional;
  }
}

export default Activity;