import "./PricingSection.css";
import {
  updateDocument,
} from "../../../services/document/documentService";

export default function PricingSection({
  document,
  setDocument,
}) {
  const pricing = document.pricing;

  const updatePricing = (field, value) => {
    setDocument(
      updateDocument(document, "pricing", {
        [field]: value,
      })
    );
  };

  return (
    <div className="editor-section">

      <div className="section-title">
        💰 Pricing
      </div>

      <div className="field">
        <label>Currency</label>

        <select
          value={pricing.currency}
          onChange={(e) =>
            updatePricing("currency", e.target.value)
          }
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="OMR">OMR</option>
          <option value="GBP">GBP</option>
          <option value="INR">INR</option>
        </select>
      </div>

      <div className="field">
        <label>Price Type</label>

        <select
          value={pricing.priceType}
          onChange={(e) =>
            updatePricing("priceType", e.target.value)
          }
        >
          <option>Per Person</option>
          <option>Per Booking</option>
          <option>Per Room</option>
          <option>Package</option>
        </select>
      </div>

      <div className="field">
        <label>Adult Price</label>

        <input
          type="number"
          value={pricing.adults}
          onChange={(e) =>
            updatePricing(
              "adults",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="field">
        <label>Child Price</label>

        <input
          type="number"
          value={pricing.children}
          onChange={(e) =>
            updatePricing(
              "children",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="field">
        <label>Infant Price</label>

        <input
          type="number"
          value={pricing.infants}
          onChange={(e) =>
            updatePricing(
              "infants",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="field">
        <label>Single Supplement</label>

        <input
          type="number"
          value={pricing.singleSupplement}
          onChange={(e) =>
            updatePricing(
              "singleSupplement",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="field">
        <label>Discount</label>

        <input
          type="number"
          value={pricing.discount}
          onChange={(e) =>
            updatePricing(
              "discount",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="field">
        <label>Tax</label>

        <input
          type="number"
          value={pricing.tax}
          onChange={(e) =>
            updatePricing(
              "tax",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="field">
        <label>Grand Total</label>

        <input
          type="number"
          value={pricing.grandTotal}
          onChange={(e) =>
            updatePricing(
              "grandTotal",
              Number(e.target.value)
            )
          }
        />
      </div>

      <div className="field">
        <label>Quotation Valid Until</label>

        <input
          type="date"
          value={pricing.validity}
          onChange={(e) =>
            updatePricing(
              "validity",
              e.target.value
            )
          }
        />
      </div>

    </div>
  );
}