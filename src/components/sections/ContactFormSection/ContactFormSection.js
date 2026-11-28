import { storyblokEditable } from "@storyblok/react/rsc";
import { fetchConfig } from "@/lib/storyblok-api";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import ContactForm from "./ContactForm";

const DEFAULTS = {
  es: {
    email: "E-mail",
    message: "Mensaje",
    button: "Enviar",
    success: "¡Gracias! Te respondo a la brevedad.",
    error: "No se pudo enviar el mensaje. Intentá nuevamente.",
    sending: "Enviando…",
  },
  en: {
    email: "E-mail",
    message: "Message",
    button: "Send",
    success: "Thank you! I'll get back to you soon.",
    error: "The message could not be sent. Please try again.",
    sending: "Sending…",
  },
};

export default async function ContactFormSection({ blok, lang, pageTitle }) {
  const config = await fetchConfig(lang);
  const d = DEFAULTS[lang] || DEFAULTS.es;

  return (
    <section {...storyblokEditable(blok)} id={blok.anchor_id || "contacto"} className="container">
      <SectionTitle size="lg">{blok.title}</SectionTitle>
      <ContactForm
        lang={lang}
        origin={pageTitle || blok.title}
        labels={{
          email: blok.email_label || d.email,
          message: blok.message_label || d.message,
          button: blok.button_text || d.button,
          success: config.form_success_message || d.success,
          error: config.form_error_message || d.error,
          sending: d.sending,
        }}
      />
    </section>
  );
}
