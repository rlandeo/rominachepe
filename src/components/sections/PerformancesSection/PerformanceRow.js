import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./PerformancesSection.module.css";

export default function PerformanceRow({ blok }) {
  if (!blok.year && !blok.venue) return null;
  return (
    <li {...storyblokEditable(blok)} className={styles.row}>
      <span className={styles.year}>{blok.year}</span>
      <span className={styles.venue}>{blok.venue}</span>
    </li>
  );
}
