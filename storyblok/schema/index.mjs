// Bloques de sección (pueden ir en page.body / production.body)
export const sectionNames = [
  "hero_section",
  "media_section",
  "text_section",
  "buttons_section",
  "quote_image_section",
  "quote_section",
  "gallery_section",
  "credits_section",
  "press_section",
  "performances_section",
  "testimonials_section",
  "productions_section",
  "contact_form_section",
];

// Sub-bloques anidados
export const nestedNames = [
  "button",
  "award_item",
  "credit_row",
  "press_item",
  "performance_row",
  "testimonial_card",
  "nav_link",
];

// Content types (raíz)
export const rootNames = ["page", "production", "site_config"];

export async function loadComponents() {
  const files = [...nestedNames, ...sectionNames, ...rootNames];
  return Promise.all(files.map(async (name) => (await import(`./components/${name}.mjs`)).default));
}
