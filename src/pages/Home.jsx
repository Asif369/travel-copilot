import { useNavigate } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import styles from "./Home.module.css";

const actions = [
  {
    title: "New Inquiry",
    icon: "📥",
    path: "/inquiry",
    description: "Analyze customer enquiry",
  },
  {
  title: "Document Studio",
  icon: "📄",
  path: "/documents",
  description: "Create premium travel documents",
},
  {
    title: "WhatsApp",
    icon: "💬",
    path: "/whatsapp",
    description: "Generate replies",
  },
  {
    title: "Email",
    icon: "📧",
    path: "/email",
    description: "Generate emails",
  },
  {
    title: "Knowledge",
    icon: "📚",
    path: "/knowledge",
    description: "Hotels & Tours",
  },
  {
    title: "Settings",
    icon: "⚙️",
    path: "/settings",
    description: "Application settings",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <PageLayout title="Home">
      <div className={styles.welcome}>
        <h1>🌍 Welcome back, Asif</h1>

        <p>
          Reservation Executive • Travel Copilot
        </p>
      </div>

      <h2 className={styles.heading}>Quick Actions</h2>

      <div className={styles.grid}>
        {actions.map((item) => (
          <div
            key={item.title}
            className={styles.card}
            onClick={() => navigate(item.path)}
          >
            <div className={styles.icon}>
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.panel}>
          <h2>Recent Activity</h2>

          <ul>
            <li>Quotation generated</li>
            <li>Customer enquiry analysed</li>
            <li>Email created</li>
            <li>WhatsApp copied</li>
          </ul>
        </div>

        <div className={styles.panel}>
          <h2>Travel Tip</h2>

          <p>
            Always confirm arrival flight details
            before generating vouchers.
          </p>
        </div>
      </div>
    </PageLayout>
  );
}