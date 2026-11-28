import Link from "next/link";
import { storyblokEditable } from "@storyblok/react/rsc";
import { fetchConfig, fetchProductions } from "@/lib/storyblok-api";
import { storyPath } from "@/lib/i18n";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import ProductionCard from "./ProductionCard";
import styles from "./ProductionsSection.module.css";

// Lista automáticamente las producciones cuyo `status` incluye el estado elegido.
export default async function ProductionsSection({ blok, lang }) {
  const [productions, config] = await Promise.all([
    fetchProductions(blok.status || "distribution", lang),
    fetchConfig(lang),
  ]);
  if (!productions.length) return null;
  const isList = blok.layout === "list";

  return (
    <section {...storyblokEditable(blok)} id={blok.anchor_id || undefined} className="container">
      <SectionTitle size={isList ? "lg" : "md"} accent>
        {blok.title}
      </SectionTitle>

      {isList ? (
        <ul className={styles.list}>
          {productions.map((story) => (
            <li key={story.uuid}>
              <Link href={storyPath(story.full_slug, lang)} className={styles.listLink}>
                {story.content.title || story.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className={styles.grid}>
          {productions.map((story) => (
            <li key={story.uuid}>
              <ProductionCard
                story={story}
                lang={lang}
                directorLabel={config.director_label || (lang === "en" ? "Director:" : "Dirección:")}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
