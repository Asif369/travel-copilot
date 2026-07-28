export default function generateReservationQuote(reservation) {

    const hotelTotal =
        reservation.hotel?.total || 0;

    const vehicleTotal =
        reservation.vehicle?.total || 0;

    const activitiesTotal =
        reservation.activities?.reduce(
            (sum, activity) =>
                sum + (activity.price || 0),
            0
        ) || 0;

    const subtotal =
        hotelTotal +
        vehicleTotal +
        activitiesTotal;

    const markup =
        subtotal *
        ((reservation.markupPercentage || 0) / 100);

    const grandTotal =
        subtotal + markup;

    return {

        customer: {

            name:
                reservation.customerName,

            nationality:
                reservation.nationality,

        },

        travel: {

            arrival:
                reservation.arrivalDate,

            departure:
                reservation.departureDate,

            guests:
                reservation.numberOfGuests,

        },

        hotel:
            reservation.hotel,

        vehicle:
            reservation.vehicle,

        activities:
            reservation.activities,

        pricing: {

            hotelTotal,

            vehicleTotal,

            activitiesTotal,

            subtotal,

            markup,

            grandTotal,

        }

    };

}