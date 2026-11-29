import { storyblokEditable } from "@storyblok/react/rsc";
import HeroLayout from "@/components/ui/HeroLayout/HeroLayout";

export default function HeroSection({ blok }) {
  return (
    <HeroLayout
      {...storyblokEditable(blok)}
      image={blok.background_image}
      video={blok.background_video}
      title={blok.title}
      subtitle={blok.subtitle}
      variant="home"
    />
  );
}
