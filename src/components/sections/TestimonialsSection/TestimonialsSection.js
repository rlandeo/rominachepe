import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import Carousel from "@/components/ui/Carousel/Carousel";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";

export default function TestimonialsSection({ blok, lang }) {
  if (!blok.items?.length) return null;
  const labels = lang === "en" ? { prev: "Previous", next: "Next" } : { prev: "Anterior", next: "Siguiente" };
  return (
    <section {...storyblokEditable(blok)} className="container">
      <SectionTitle>{blok.title}</SectionTitle>
      <Carousel labels={labels}>
        {blok.items.map((item) => (
          <StoryblokServerComponent blok={item} key={item._uid} />
        ))}
      </Carousel>
    </section>
  );
}
