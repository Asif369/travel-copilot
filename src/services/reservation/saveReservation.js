let reservationCounter = 1;

export default function saveReservation(reservation) {

    const reservationNumber =
        `TR-${new Date().getFullYear()}-${String(
            reservationCounter++
        ).padStart(5, "0")}`;

    return {

        ...reservation,

        reservationNumber,

        createdAt: new Date().toISOString(),

        updatedAt: new Date().toISOString(),

        status: "Draft"

    };

}