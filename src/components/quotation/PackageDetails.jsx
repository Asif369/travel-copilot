import KeyValueTable from "./KeyValueTable";

export default function PackageDetails({
  document,
}) {
  const { customer, trip } = document;

  const rows = [
    {
      label: "Customer",
      value: customer.name,
    },
    {
      label: "Destination",
      value: trip.destination,
    },
    {
      label: "Package",
      value: trip.packageName,
    },
    {
      label: "Duration",
      value: `${trip.days} Days / ${trip.nights} Nights`,
    },
    {
      label: "Language",
      value: trip.language,
    },
  ];

  return (
    <section className="quotation-section">

      <div className="quotation-meta">

        <div>
          <strong>Quotation No:</strong>{" "}
          {trip.quotationNo}
        </div>

        <div>
          <strong>Date:</strong>{" "}
          {trip.quotationDate}
        </div>

      </div>

      <h2>PACKAGE DETAILS</h2>

      <KeyValueTable rows={rows} />

    </section>
  );
}