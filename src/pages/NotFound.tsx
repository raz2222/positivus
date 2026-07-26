import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import Highlight from "@/components/ui/Highlight";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";

const NotFound = () => {
  const { t } = useLanguage();
  useDocumentMeta("404 — Positivus", t.notFound.body);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background px-5 text-center">
      <p className="text-[60px] font-medium">
        <Highlight>404</Highlight>
      </p>
      <p className="max-w-[420px] text-[18px]">{t.notFound.body}</p>
      <Link to="/">
        <Button>{t.notFound.back}</Button>
      </Link>
    </div>
  );
};

export default NotFound;
