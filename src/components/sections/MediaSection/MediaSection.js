import { storyblokEditable } from "@storyblok/react/rsc";
import Media from "@/components/ui/Media/Media";

// Imagen o video a todo el ancho del contenedor.
export default function MediaSection({ blok, isFirst = false }) {
  return (
    <section {...storyblokEditable(blok)} className="container" data-media-section>
      <Media
        image={blok.image}
        video={blok.video}
        autoplay={blok.autoplay !== false}
        ratio={blok.ratio || "3/2"}
        sizes="(min-width: 1330px) 1250px, 100vw"
        priority={isFirst}
      />
    </section>
  );
}
