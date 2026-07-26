import { useEffect } from "react";

/**
 * Sets the document title and meta description for the active page.
 *
 * This deliberately lives with the page rather than the LanguageProvider:
 * child effects run before parent effects, so a provider-level title would
 * overwrite the page's on every language change.
 */
export function useDocumentMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [title, description]);
}
