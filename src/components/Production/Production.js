import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import HeroLayout from "@/components/ui/HeroLayout/HeroLayout";
import styles from "@/components/Page/Page.module.css";

// Content type "production": hero automático con los datos de la obra + `body`.
export default function Production({ blok, lang }) {
  const title = blok.title;

  return (
    <main
      {...storyblokEditable(blok)}
      className={styles.main}
      data-background={blok.background === "secondary" ? "secondary" : "primary"}
    >
      <HeroLayout
        image={blok.cover_image?.filename ? blok.cover_image : blok.poster}
        video={blok.cover_video}
        title={title}
        overlay
        variant="production"
      >
        {blok.awards?.length > 0 &&
          blok.awards.map((award) => <StoryblokServerComponent blok={award} key={award._uid} />)}
      </HeroLayout>

      {blok.body?.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} lang={lang} pageTitle={title} />
      ))}
    </main>
  );
}
