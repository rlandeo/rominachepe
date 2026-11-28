import Link from "next/link";
import SbImage from "@/components/ui/SbImage";
import { storyPath } from "@/lib/i18n";
import styles from "./ProductionsSection.module.css";

// Tarjeta de obra: los datos salen de la story `production`.
export default function ProductionCard({ story, lang, directorLabel }) {
  const { content } = story;
  return (
    <Link href={storyPath(story.full_slug, lang)} className={styles.card}>
      <div className={styles.poster}>
        <SbImage asset={content.poster || content.cover_image} fill sizes="(min-width: 768px) 40vw, 100vw" />
      </div>
      <div className={styles.texts}>
        <h3 className={styles.cardTitle}>{content.title || story.name}</h3>
        {content.director && (
          <p>
            <strong>{directorLabel}</strong> {content.director}
          </p>
        )}
      </div>
    </Link>
  );
}
