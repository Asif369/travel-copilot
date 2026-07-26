import "./quotation.css";

import CompanyHeader from "./CompanyHeader";
import PackageDetails from "./PackageDetails";
import AccommodationCard from "./AccommodationCard";
import PriceCard from "./PriceCard";
import ItinerarySection from "./ItinerarySection";
import NotesSection from "./NotesSection";

export default function QuotationPreview({
  document,
}) {
  return (
    <div className="quotation-document">
      <CompanyHeader />

      <PackageDetails
        document={document}
      />

      <AccommodationCard
        document={document}
      />

      <PriceCard
        document={document}
      />

      <ItinerarySection
        document={document}
      />

      <NotesSection
        document={document}
      />
    </div>
  );
}