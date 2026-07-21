import { Link } from "react-router-dom";
import { useState } from "react";
import PageToolbar from "../components/layout/PageToolbar";
import PageLayout from "../components/layout/PageLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import SummaryCard from "../components/inquiry/SummaryCard";
import { useInquiry } from "../context/InquiryContext";

import styles from "./InquiryAnalyzer.module.css";

export default function InquiryAnalyzer() {
  const { inquiry, setInquiry, resetInquiry } = useInquiry();

  const [text, setText] = useState("");

  function analyzeInquiry() {
    setInquiry({
      ...inquiry,
      originalInquiry: text,
    });

    alert(
      "Inquiry saved successfully!\n\nParser will be added in the next step."
    );
  }

  function clearInquiry() {
    setText("");
    resetInquiry();
  }

  return (
    <PageLayout title="New Inquiry">
      <PageToolbar
    title="New Inquiry"
    subtitle="Paste the customer's enquiry below and let Travel Copilot extract all important travel information automatically."
    current="inquiry"
/>

      <Card title="Inquiry Analyzer">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste the complete customer inquiry here..."
          rows={14}
          style={{
            width: "100%",
            padding: 15,
            fontSize: 15,
            borderRadius: 8,
            border: "1px solid #d1d5db",
            resize: "vertical",
            boxSizing: "border-box",
            marginBottom: 20,
          }}
        />

        <Button onClick={analyzeInquiry}>Analyze Inquiry</Button>

        <Button type="secondary" onClick={clearInquiry}>
          Clear
        </Button>
      </Card>

      <Card title="Inquiry Summary">
        <div className={styles.summaryGrid}>
          <SummaryCard
            icon="👤"
            title="Customer"
            value={inquiry.customerName}
          />

          <SummaryCard
            icon="📍"
            title="Destination"
            value={inquiry.destination}
          />

          <SummaryCard
            icon="📅"
            title="Travel Dates"
            value={
              inquiry.startDate && inquiry.endDate
                ? `${inquiry.startDate} → ${inquiry.endDate}`
                : "-"
            }
          />

          <SummaryCard
            icon="🧳"
            title="Duration"
            value={inquiry.duration}
          />

          <SummaryCard
            icon="👨‍👩‍👧"
            title="Travellers"
            value={`${inquiry.adults || 0} Adults • ${
              inquiry.children || 0
            } Children`}
          />

          <SummaryCard
            icon="💰"
            title="Budget"
            value={inquiry.budget}
          />

          <SummaryCard
            icon="🏨"
            title="Hotel Preference"
            value={inquiry.hotelPreference}
          />

          <SummaryCard
            icon="🚌"
            title="Transport"
            value={inquiry.transport}
          />
        </div>

        <div className={styles.detailsCard}>
          <h3 className={styles.sectionTitle}>🎯 Interests</h3>

          <p>
            {inquiry.interests.length
              ? inquiry.interests.join(", ")
              : "-"}
          </p>

          <h3 className={styles.sectionTitle}>📝 Special Requests</h3>

          <p>
            {inquiry.specialRequests.length
              ? inquiry.specialRequests.join(", ")
              : "-"}
          </p>
        </div>
      </Card>
    </PageLayout>
  );
}