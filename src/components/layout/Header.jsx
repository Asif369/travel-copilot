import {
  Bell,
  CalendarDays,
  Search,
} from "lucide-react";

import styles from "./Header.module.css";

export default function Header({ title }) {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title} title={title}>
          {title}
        </h1>

        <p className={styles.subtitle}>
          Welcome back! Ready to build another amazing trip?
        </p>
      </div>

      <div className={styles.right}>
        <div className={styles.search}>
          <Search size={18} />

          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        <div className={styles.date}>
          <CalendarDays size={18} />

          <span>{today}</span>
        </div>

        <button
          className={styles.notification}
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className={styles.profile}>
          <div className={styles.avatar}>
            A
          </div>

          <div className={styles.userInfo}>
            <h4>Asif</h4>

            <p>Reservation Executive</p>
          </div>
        </div>
      </div>
    </header>
  );
}