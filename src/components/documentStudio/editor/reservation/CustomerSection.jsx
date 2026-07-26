import "./CustomerSection.css";
import { updateDocument } from "../../../../services/document/documentService";

export default function CustomerSection({ document, setDocument }) {
  const updateCustomer = (field, value) => {
    setDocument(
      updateDocument(document, "customer", {
        ...document.customer,
        [field]: value,
      })
    );
  };

  return (
    <div className="editor-section">
      <div className="section-title">
        👤 Customer
      </div>

      <div className="field">
        <label>Title</label>
        <select
          value={document.customer.title}
          onChange={(e) => updateCustomer("title", e.target.value)}
        >
          <option>Mr.</option>
          <option>Mrs.</option>
          <option>Ms.</option>
          <option>Dr.</option>
        </select>
      </div>

      <div className="field">
        <label>First Name</label>
        <input
          value={document.customer.firstName}
          onChange={(e) => updateCustomer("firstName", e.target.value)}
        />
      </div>

      <div className="field">
        <label>Last Name</label>
        <input
          value={document.customer.lastName}
          onChange={(e) => updateCustomer("lastName", e.target.value)}
        />
      </div>

      <div className="field">
        <label>Nationality</label>
        <input
          value={document.customer.nationality}
          onChange={(e) => updateCustomer("nationality", e.target.value)}
        />
      </div>

      <div className="field">
        <label>Email</label>
        <input
          value={document.customer.email}
          onChange={(e) => updateCustomer("email", e.target.value)}
        />
      </div>

      <div className="field">
        <label>Phone</label>
        <input
          value={document.customer.phone}
          onChange={(e) => updateCustomer("phone", e.target.value)}
        />
      </div>

      <div className="field">
        <label>Adults</label>
        <input
          type="number"
          value={document.customer.adults}
          onChange={(e) =>
            updateCustomer("adults", Number(e.target.value))
          }
        />
      </div>

      <div className="field">
        <label>Children</label>
        <input
          type="number"
          value={document.customer.children}
          onChange={(e) =>
            updateCustomer("children", Number(e.target.value))
          }
        />
      </div>

      <div className="field">
        <label>Infants</label>
        <input
          type="number"
          value={document.customer.infants}
          onChange={(e) =>
            updateCustomer("infants", Number(e.target.value))
          }
        />
      </div>
    </div>
  );
}