import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.main}>
      <div className="container">
        <h1 className={styles.title}>404</h1>
        <p className={styles.text}>
          Página no encontrada · Page not found
        </p>
        <Link href="/" className={styles.link}>
          Volver al inicio · Back home
        </Link>
      </div>
    </main>
  );
}
