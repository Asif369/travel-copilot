import autoBuildTour from "../../services/automation/autoBuildTour";
import generateReservationQuote from "../../services/quotation/generateReservationQuote";
import saveReservation from "../../services/reservation/saveReservation";

class ReservationController {
  constructor(reservation, updateReservation) {
    this.reservation = reservation;
    this.updateReservation = updateReservation;
  }

  /**
   * Auto build itinerary, hotel and vehicle
   */
  autoBuild() {
    const {
      numberOfGuests,
      cities,
      hotelStars,
    } = this.reservation;

    const result = autoBuildTour({
      guests: numberOfGuests,
      cities,
      hotelStars,
    });

    this.updateReservation({
      hotel: result.hotels?.[0] || null,
      hotels: result.hotels || [],
      vehicle: result.vehicle || null,
      itinerary: result.itinerary || [],
    });

    return result;
  }

  /**
   * Hotel selected by user
   */
  selectHotel(hotel) {
    this.updateReservation({
      hotel,
    });
  }

  /**
   * Vehicle selected
   */
  selectVehicle(vehicle) {
    this.updateReservation({
      vehicle,
    });
  }

  /**
   * Add / Remove Activity
   */
  toggleActivity(activity) {
    const current =
      this.reservation.activities || [];

    const exists = current.find(
      (item) => item.id === activity.id
    );

    let updated = [];

    if (exists) {
      updated = current.filter(
        (item) => item.id !== activity.id
      );
    } else {
      updated = [...current, activity];
    }

    this.updateReservation({
      activities: updated,
    });
  }

  /**
   * Generate quotation object
   */
  generateQuote() {
    return generateReservationQuote(
      this.reservation
    );
  }

  /**
   * Save reservation
   */
  save() {
    return saveReservation(
      this.reservation
    );
  }

  /**
   * Reset reservation
   */
  reset(resetReservation) {
    resetReservation();
  }
}

export default ReservationController;