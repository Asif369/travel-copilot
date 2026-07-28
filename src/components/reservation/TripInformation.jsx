import React from "react";

const TripInformation = ({ reservation, onChange }) => {

  const update = (field, value) => {
    onChange({
      ...reservation,
      [field]: value,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-5 mt-5">

      <h2 className="text-xl font-semibold mb-4">
        Trip Information
      </h2>

      <div className="grid grid-cols-4 gap-4">

        <div>
          <label>Guests</label>

          <input
            type="number"
            value={reservation.numberOfGuests}
            onChange={(e) =>
              update(
                "numberOfGuests",
                Number(e.target.value)
              )
            }
            className="w-full border rounded p-2"
          />
        </div>

        <div>
          <label>Nights</label>

          <input
            type="number"
            value={reservation.numberOfNights}
            onChange={(e) =>
              update(
                "numberOfNights",
                Number(e.target.value)
              )
            }
            className="w-full border rounded p-2"
          />
        </div>

        <div>

          <label>Season</label>

          <select
            value={reservation.season}
            onChange={(e) =>
              update("season", e.target.value)
            }
            className="w-full border rounded p-2"
          >

            <option value="lowSeason">
              Low Season
            </option>

            <option value="highSeason">
              High Season
            </option>

          </select>

        </div>

        <div>

          <label>Markup %</label>

          <input
            type="number"
            value={reservation.markupPercentage}
            onChange={(e) =>
              update(
                "markupPercentage",
                Number(e.target.value)
              )
            }
            className="w-full border rounded p-2"
          />

        </div>

      </div>

    </div>
  );
};

export default TripInformation;