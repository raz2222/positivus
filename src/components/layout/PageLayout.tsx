import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

interface PageLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
  /** Inner pages start at the top; the home page keeps the browser's position. */
  resetScroll?: boolean;
}

/** Shared chrome for every route: progress bar, navbar, main, footer. */
const PageLayout = ({
  title,
  description,
  children,
  resetScroll = true,
}: PageLayoutProps) => {
  useDocumentMeta(title, description);

  useEffect(() => {
    if (resetScroll) window.scrollTo(0, 0);
  }, [resetScroll]);

  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default PageLayout;
