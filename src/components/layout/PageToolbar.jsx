import { Link } from "react-router-dom";
import styles from "./PageToolbar.module.css";

export default function PageToolbar({
  title,
  current,
}) {
  const actions = [
    {
      key: "home",
      label: "🏠 Home",
      path: "/",
    },
    {
      key: "inquiry",
      label: "📥 Inquiry",
      path: "/inquiry",
    },
    {
      key: "quote",
      label: "🧳 Quote",
      path: "/quote",
    },
    {
      key: "knowledge",
      label: "📚 Knowledge",
      path: "/knowledge",
    },
    {
      key: "email",
      label: "✉️ Email",
      path: "/email",
    },
    {
      key: "whatsapp",
      label: "💬 WhatsApp",
      path: "/whatsapp",
    },
    {
      key: "hotels",
      label: "🏨 Hotels",
      path: "/hotels",
    },
    {
      key: "activities",
      label: "🎯 Activities",
      path: "/activities",
    },
    {
      key: "tours",
      label: "🗺️ Tours",
      path: "/tours",
    },
    {
      key: "excursions",
      label: "🚌 Excursions",
      path: "/excursions",
    },
  ];

  return (
    <>
      <nav className={styles.breadcrumb}>
        <Link
          to="/"
          className={styles.homeLink}
        >
          🏠 Home
        </Link>

        <span className={styles.separator}>›</span>

        <span className={styles.currentPage}>
          {title}
        </span>
      </nav>

      <section className={styles.navigationCard}>
        <div className={styles.navigationHeader}>
          <h3>Quick Navigation</h3>

          <span>
            Switch between Travel Copilot modules
          </span>
        </div>

        <div className={styles.actions}>
          {actions.map((action) => (
            <Link
              key={action.key}
              to={action.path}
              className={`${styles.action} ${
                current === action.key
                  ? styles.active
                  : ""
              }`}
            >
              {action.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}