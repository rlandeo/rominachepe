import { Inter, Righteous } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { hasLocale, locales } from "@/lib/i18n";
import { fetchConfig } from "@/lib/storyblok-api";
import ThemeStyles from "@/components/layout/ThemeStyles";
import SiteHeader from "@/components/layout/SiteHeader/SiteHeader";
import SmoothScroll from "@/components/layout/SmoothScroll";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const righteous = Righteous({ variable: "--font-righteous", subsets: ["latin"], weight: "400" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Romina Chepe", template: "%s | Romina Chepe" },
  description: "Productora artística y gestora cultural.",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const config = await fetchConfig(lang);

  return (
    <html lang={lang} className={`${inter.variable} ${righteous.variable}`}>
      <body>
        <ThemeStyles config={config} />
        <SmoothScroll>
          <SiteHeader config={config} lang={lang} />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
