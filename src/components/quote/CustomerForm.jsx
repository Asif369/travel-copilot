export default function CustomerForm({ customer, setCustomer }) {
  return (
    <input
      value={customer}
      onChange={(e) => setCustomer(e.target.value)}
      placeholder="Customer Name"
      style={{
        width: "350px",
        padding: "12px",
        marginBottom: "15px",
        display: "block",
      }}
    />
  );
}