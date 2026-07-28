import React, { useMemo } from "react";
import hotels from "../../../data/legacy/hotels";
import Card from "../../common/Card";
import Button from "../../common/Button";

const HotelTab = ({
  destination = "",
  category = "",
  selectedHotel = null,
  onSelect,
}) => {
  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const areaMatch =
        !destination ||
        hotel.area?.toLowerCase().includes(destination.toLowerCase());

      const categoryMatch =
        !category ||
        hotel.name.includes(category) ||
        hotel.category.includes(category);

      return areaMatch && categoryMatch;
    });
  }, [destination, category]);

  return (
    <Card title="Recommended Hotels">

      {filteredHotels.length === 0 && (
        <p>No hotels found.</p>
      )}

      {filteredHotels.map((hotel) => (
        <div
          key={hotel.id}
          className="border rounded-lg p-4 mb-3 flex justify-between items-center"
        >
          <div>

            <h3 className="font-semibold text-lg">
              {hotel.name}
            </h3>

            <p className="text-gray-500">
              {hotel.category}
            </p>

            <p className="text-sm text-gray-400">
              {hotel.area}
            </p>

          </div>

          <div className="text-right">

            <div className="font-bold mb-2">
              OMR{" "}
              {hotel.lowSeason?.default ??
                hotel.lowSeason?.raw ??
                "-"}
            </div>

            <Button
              onClick={() => onSelect(hotel)}
            >
              {selectedHotel?.id === hotel.id
                ? "Selected"
                : "Select"}
            </Button>

          </div>

        </div>
      ))}

    </Card>
  );
};

export default HotelTab;