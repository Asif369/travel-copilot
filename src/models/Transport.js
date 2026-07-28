class Transport {
  constructor({
    vehicleName = "",

    service = "",

    driver = true,
  }) {
    this.vehicleName = vehicleName;

    this.service = service;

    this.driver = driver;
  }
}

export default Transport;