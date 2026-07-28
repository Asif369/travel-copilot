import React, { useState } from "react";

import CustomerInformation from "../../components/reservation/CustomerInformation";
import TripInformation from "../../components/reservation/TripInformation";

const ReservationWorkspace = () => {

  const [reservation, setReservation] = useState({
    customerName: "",
    nationality: "",
    arrivalDate: "",
    departureDate: "",
    numberOfGuests: 2,
    numberOfNights: 1,
    season: "lowSeason",
    markupPercentage: 20,
  });

  return (
    <div className="p-6 space-y-6">

      <CustomerInformation
        reservation={reservation}
        onChange={setReservation}
      />

      <TripInformation
        reservation={reservation}
        onChange={setReservation}
      />

    </div>
  );
};

export default ReservationWorkspace;