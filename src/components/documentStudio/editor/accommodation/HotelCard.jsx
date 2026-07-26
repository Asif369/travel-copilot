import "./HotelCard.css";

import HotelSelector from "./HotelSelector";
import StayInformation from "./StayInformation";
import MealPlanSelector from "./MealPlanSelector";
import RoomTypeSelector from "./RoomTypeSelector";
import OccupancySelector from "./OccupancySelector";
import RateDisplay from "./RateDisplay";

import {
  updateHotel,
  removeHotel,
} from "../../../../services/document/documentService";

export default function HotelCard({
  hotel,
  index,
  document,
  setDocument,
}) {
  return (
    <div className="hotel-card">

      <div className="hotel-card-header">

        <h4>
          Hotel {index + 1}
        </h4>

        {document.accommodation.length > 1 && (
          <button
            className="remove-hotel"
            onClick={() =>
              setDocument(
                removeHotel(document, hotel.id)
              )
            }
          >
            Remove
          </button>
        )}

      </div>

      <HotelSelector
        hotel={hotel}
        document={document}
        setDocument={setDocument}
        updateHotel={updateHotel}
      />

      <StayInformation
        hotel={hotel}
        document={document}
        setDocument={setDocument}
        updateHotel={updateHotel}
      />

      <MealPlanSelector
        hotel={hotel}
        document={document}
        setDocument={setDocument}
        updateHotel={updateHotel}
      />

      <RoomTypeSelector
        hotel={hotel}
        document={document}
        setDocument={setDocument}
        updateHotel={updateHotel}
      />

      <OccupancySelector
        hotel={hotel}
        document={document}
        setDocument={setDocument}
        updateHotel={updateHotel}
      />

      <RateDisplay
        hotel={hotel}
      />

    </div>
  );
}