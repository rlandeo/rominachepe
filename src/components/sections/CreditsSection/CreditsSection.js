import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import styles from "./CreditsSection.module.css";

export default function CreditsSection({ blok }) {
  return (
    <section {...storyblokEditable(blok)} className="container">
      <SectionTitle>{blok.title}</SectionTitle>
      <dl className={styles.list}>
        {blok.items?.map((item) => (
          <StoryblokServerComponent blok={item} key={item._uid} />
        ))}
      </dl>
    </section>
  );
}
