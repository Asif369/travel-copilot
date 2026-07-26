export default function PriceCard({ document }) {
  const { pricing } = document;

  return (
    <section className="quotation-section">
      <h2>TOTAL PACKAGE PRICE</h2>

      <div
        style={{
          textAlign: "center",
          padding: "25px 0",
        }}
      >
        <h1
          style={{
            color: "#004b87",
            marginBottom: "8px",
          }}
        >
          {pricing.currency} {pricing.grandTotal}
        </h1>

        <strong>{pricing.priceType?.toUpperCase() ?? ""}</strong>
      </div>
    </section>
  );
}