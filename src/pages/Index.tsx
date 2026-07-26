import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandLogos from "@/components/BrandLogos";
import Services from "@/components/Services";
import CtaProposal from "@/components/CtaProposal";
import CaseStudies from "@/components/CaseStudies";
import WorkingProcess from "@/components/WorkingProcess";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

const Index = () => {
  const { t } = useLanguage();
  useDocumentMeta(t.meta.title, t.meta.description);

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <BrandLogos />
        <Services />
        <CtaProposal />
        <CaseStudies />
        <WorkingProcess />
        <Team />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
