import PageLayout from "../components/layout/PageLayout";
import PageToolbar from "../components/layout/PageToolbar";

export default function EmailGenerator() {
  return (
    <PageLayout title="Italian Email Generator">
      <PageToolbar
        title="Italian Email Generator"
        subtitle="Generate professional emails for your travel customers."
        current="email"
      />

      <div
        style={{
          background: "#ffffff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 5px 18px rgba(0,0,0,.08)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            marginTop: 0,
            color: "#0f172a",
          }}
        >
          ✉️ Italian Email Generator
        </h2>

        <p
          style={{
            color: "#64748b",
            fontSize: "17px",
            marginBottom: "30px",
          }}
        >
          Generate professional emails for hotels, suppliers and customers.
        </p>

        <div
          style={{
            padding: "40px",
            border: "2px dashed #d1d5db",
            borderRadius: "12px",
            color: "#94a3b8",
            fontSize: "18px",
          }}
        >
          🚧 Email Generator UI will be implemented in the next sprint.
        </div>
      </div>
    </PageLayout>
  );
}