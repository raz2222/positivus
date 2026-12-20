import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { CtaProvider } from "@/components/cta/CtaProvider";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import UseCases from "./pages/UseCases";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import ThankYou from "./pages/ThankYou";
import Admin from "./pages/Admin";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

/** The footer used to point at a bare `#privacy` anchor; old links land on the page. */
const LegacyPrivacyAnchor = () => {
  const { hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (hash === "#privacy") navigate("/privacy", { replace: true });
  }, [hash, navigate]);
  return null;
};

const App = () => (
  <LanguageProvider>
    <BrowserRouter>
      {/* CtaProvider owns the contact and calculator dialogs, and sits inside
          the router so they can navigate to /thank-you on submit. */}
      <CtaProvider>
        <LegacyPrivacyAnchor />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/use-cases" element={<UseCases />} />
          <Route path="/use-cases/:slug" element={<CaseStudyDetail />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy" element={<Legal key="privacy" doc="privacy" />} />
          <Route path="/terms" element={<Legal key="terms" doc="terms" />} />
          <Route path="/cookies" element={<Legal key="cookies" doc="cookies" />} />
          <Route path="/accessibility" element={<Legal key="accessibility" doc="accessibility" />} />
          {/* Hidden operator view: not linked anywhere, noindex, and every
              query is password-checked inside Postgres. */}
          <Route path="/admin" element={<Admin />} />
          {/* Add all custom routes above the catch-all "*" route. */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </CtaProvider>
    </BrowserRouter>
  </LanguageProvider>
);

export default App;
