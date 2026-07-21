import styles from "./SummaryCard.module.css";

export default function SummaryCard({
  icon,
  title,
  value,
}) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        {icon}
      </div>

      <div>
        <p className={styles.title}>
          {title}
        </p>

        <h3 className={styles.value}>
          {value || "-"}
        </h3>
      </div>
    </div>
  );
}