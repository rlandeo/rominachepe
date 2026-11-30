import { apiPlugin, storyblokInit } from "@storyblok/react/rsc";
import { STORYBLOK_API_OPTIONS } from "@/lib/storyblok-config";

import Page from "@/components/Page/Page";
import Production from "@/components/Production/Production";
import AwardItem from "@/components/Production/AwardItem";
import Button from "@/components/ui/Button/Button";
import HeroSection from "@/components/sections/HeroSection/HeroSection";
import MediaSection from "@/components/sections/MediaSection/MediaSection";
import TextSection from "@/components/sections/TextSection/TextSection";
import ButtonsSection from "@/components/sections/ButtonsSection/ButtonsSection";
import QuoteImageSection from "@/components/sections/QuoteImageSection/QuoteImageSection";
import QuoteSection from "@/components/sections/QuoteSection/QuoteSection";
import GallerySection from "@/components/sections/GallerySection/GallerySection";
import CreditsSection from "@/components/sections/CreditsSection/CreditsSection";
import CreditRow from "@/components/sections/CreditsSection/CreditRow";
import PressSection from "@/components/sections/PressSection/PressSection";
import PressItem from "@/components/sections/PressSection/PressItem";
import PerformancesSection from "@/components/sections/PerformancesSection/PerformancesSection";
import PerformanceRow from "@/components/sections/PerformancesSection/PerformanceRow";
import TestimonialsSection from "@/components/sections/TestimonialsSection/TestimonialsSection";
import TestimonialCard from "@/components/sections/TestimonialsSection/TestimonialCard";
import ProductionsSection from "@/components/sections/ProductionsSection/ProductionsSection";
import ContactFormSection from "@/components/sections/ContactFormSection/ContactFormSection";

// Clave = nombre técnico del bloque en Storyblok. Valor = componente React.
export const components = {
  page: Page,
  production: Production,
  award_item: AwardItem,
  button: Button,
  hero_section: HeroSection,
  media_section: MediaSection,
  text_section: TextSection,
  buttons_section: ButtonsSection,
  quote_image_section: QuoteImageSection,
  quote_section: QuoteSection,
  gallery_section: GallerySection,
  credits_section: CreditsSection,
  credit_row: CreditRow,
  press_section: PressSection,
  press_item: PressItem,
  performances_section: PerformancesSection,
  performance_row: PerformanceRow,
  testimonials_section: TestimonialsSection,
  testimonial_card: TestimonialCard,
  productions_section: ProductionsSection,
  contact_form_section: ContactFormSection,
};

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  components,
  apiOptions: { ...STORYBLOK_API_OPTIONS },
  enableFallbackComponent: true, // aviso visible si falta mapear un bloque
});
