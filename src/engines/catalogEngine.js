import {
  hotels,
  destinations,
  activities,
  vehicles,
  suppliers,
  transportCatalog,
} from "../data/master";

class CatalogEngine {
  getDestination(id) {
    return destinations.find(destination => destination.id === id);
  }

  getHotelsByDestination(destinationId) {
    return hotels.filter(
      hotel => hotel.destinationId === destinationId
    );
  }

  getActivitiesByDestination(destinationId) {
    return activities.filter(
      activity => activity.destinationId === destinationId
    );
  }

  getTransportServices() {
    return transportCatalog;
  }

  getVehicle(id) {
    return vehicles.find(
      vehicle => vehicle.id === id
    );
  }

  getSupplier(id) {
    return suppliers.find(
      supplier => supplier.id === id
    );
  }
}

const catalogEngine = new CatalogEngine();

export default catalogEngine;