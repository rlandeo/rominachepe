import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import styles from "./PerformancesSection.module.css";

export default function PerformancesSection({ blok }) {
  if (!blok.items?.length) return null;
  return (
    <section {...storyblokEditable(blok)} className="container">
      <SectionTitle>{blok.title}</SectionTitle>
      <ul className={styles.list}>
        {blok.items.map((item) => (
          <StoryblokServerComponent blok={item} key={item._uid} />
        ))}
      </ul>
    </section>
  );
}
