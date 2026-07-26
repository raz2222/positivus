import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import AboutHero from "@/components/about/AboutHero";
import Stats from "@/components/about/Stats";
import Story from "@/components/about/Story";
import Values from "@/components/about/Values";
import Team from "@/components/Team";
import CtaProposal from "@/components/CtaProposal";
import ContactSection from "@/components/ContactSection";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

/**
 * /about — assembled entirely from the home page's design system: the same
 * container, section rhythm, lime section headings, outlined cards with their
 * 5px shadow, and the shared Team / CTA / Contact blocks.
 */
const About = () => {
  const { t } = useLanguage();
  useDocumentMeta(t.about.metaTitle, t.about.metaDescription);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <main>
        <AboutHero />
        <Stats />
        <Story />
        <Values />
        <Team />
        <CtaProposal />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default About;
