import RevealOnScroll from "@/components/layout/RevealOnScroll";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import JsonLd from "@/components/seo/JsonLd";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Hero from "@/components/sections/Hero";
import Learning from "@/components/sections/Learning";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import { site } from "@/data/site";
import { homeTitle, pageMetadata } from "@/lib/seo";
import { homeStructuredData } from "@/lib/structured-data";

// Server-side check only: values are never printed
for (const name of ["TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY", "SMTP_PASSWORD"]) {
  if (!process.env[name]?.trim()) {
    console.warn(`[contact] ${name} is not set. Add it to .env (see .env.example) or to the Vercel environment variables.`);
  }
}

export const metadata = pageMetadata(homeTitle, site.description, "/");

export default function Home() {
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY?.trim() ?? "";

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Education />
        <Learning />
        <Contact turnstileSiteKey={turnstileSiteKey} />
      </main>

      <SiteFooter />
      <RevealOnScroll />

      <JsonLd data={homeStructuredData()} />
    </>
  );
}
