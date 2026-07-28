import React from "react";

const CustomerInformation = ({ reservation, onChange }) => {
  const handleChange = (e) => {
    onChange({
      ...reservation,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-5">

      <h2 className="text-xl font-semibold mb-4">
        Customer Information
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <label className="block mb-1">
            Customer Name
          </label>

          <input
            type="text"
            name="customerName"
            value={reservation.customerName}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block mb-1">
            Nationality
          </label>

          <input
            type="text"
            name="nationality"
            value={reservation.nationality}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block mb-1">
            Arrival Date
          </label>

          <input
            type="date"
            name="arrivalDate"
            value={reservation.arrivalDate}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block mb-1">
            Departure Date
          </label>

          <input
            type="date"
            name="departureDate"
            value={reservation.departureDate}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
        </div>

      </div>

    </div>
  );
};

export default CustomerInformation;