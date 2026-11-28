import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./CreditsSection.module.css";

export default function CreditRow({ blok }) {
  if (!blok.label && !blok.value) return null;
  return (
    <div {...storyblokEditable(blok)} className={styles.row}>
      <dt className={styles.label}>{blok.label}</dt>
      <dd className={styles.value}>{blok.value}</dd>
    </div>
  );
}
