import Sidebar from "./Sidebar";
import Header from "./Header";
import styles from "./PageLayout.module.css";

export default function PageLayout({
  title,
  children,
}) {
  return (
    <div className={styles.layout}>
      <Sidebar />

      <div className={styles.right}>
        <Header title={title} />

        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  );
}