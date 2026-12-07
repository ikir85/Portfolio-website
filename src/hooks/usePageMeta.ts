import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://rikitinoza.com";
const DEFAULT_TITLE = "Riki Tinoza — Développeur Front-End";
const DEFAULT_DESCRIPTION =
  "Riki Tinoza, développeur front-end React et TypeScript : plus de 10 ans d'expérience, aujourd'hui chez IZI by EDF. Projets web, CV et contact.";

// Titre et description propres à chaque page (le HTML de départ ne contient que ceux de l'accueil).
const PAGES: Record<string, { title: string; description: string }> = {
  "/about": {
    title: "À propos — Riki Tinoza, développeur front-end",
    description:
      "Parcours, compétences et CV de Riki Tinoza, développeur front-end React et TypeScript, et photographe.",
  },
  "/webProject": {
    title: "Projets web — Riki Tinoza",
    description:
      "Sites réalisés par Riki Tinoza : sites vitrines, e-commerce et galerie photo avec espace d'administration.",
  },
  "/contact": {
    title: "Contact — Riki Tinoza",
    description:
      "Contacter Riki Tinoza, développeur front-end, pour une collaboration ou une opportunité en CDI / CDD.",
  },
};

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute(attr, value);
}

export default function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = PAGES[pathname];
    const title = page?.title ?? DEFAULT_TITLE;
    const description = page?.description ?? DEFAULT_DESCRIPTION;
    const url = SITE + (pathname === "/" ? "/" : pathname);

    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:url"]', "content", url);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [pathname]);
}
