import React, { useContext } from "react";
import { useAccordion } from "../../components/context/AccordionContext";
import { ThemeContext } from "../../components/context/themeContext";
import AccordionHPContent from "./accordionHPContent";
import PhotoSiteLink from "../../components/Links/PhotoSiteLink";
import DownloadLink from "../../components/Links/DowlnloadLink";
import pdfCV from "../../assets/pdf/CV_Ndinga_11_26.pdf";

// Lien du CV, en dernier point du bloc Web : texte blanc souligné (fond bleu en mobile, panneau coloré sur ordinateur)
const cvButtonClass =
  "inline-flex items-center gap-2 self-start font-inter text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 transition-colors duration-200 hover:decoration-white";

interface AccordionPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  index: number;
  number: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

/** Returns background + text colors for each panel */
const panelStyles = (index: number, theme: string) => {
  const isLight = theme === "light";
  switch (index) {
    case 0:
      return isLight
        ? {
            bg: "bg-zinc-100",
            text: "text-editorial-black",
            muted: "text-zinc-500",
          }
        : { bg: "bg-zinc-900", text: "text-white", muted: "text-zinc-400" };
    case 1:
      return isLight
        ? {
            bg: "bg-zinc-200",
            text: "text-editorial-black",
            muted: "text-zinc-600",
          }
        : { bg: "bg-zinc-800", text: "text-white", muted: "text-zinc-400" };
    case 2:
    default:
      return { bg: "bg-accent", text: "text-white", muted: "text-blue-100" };
  }
};

/**
 * Calcule la position CSS `left-*` d'un panneau en fonction du panneau ouvert.
 * Pas de useEffect, pas de state dérivé — valeur directement calculée.
 *
 * Disposition (openIndex → [panel0, panel1, panel2]) :
 *   0 → left-0      left-[60%]  left-[70%]
 *   1 → left-0      left-[10%]  left-[70%]
 *   2 → left-0      left-[10%]  left-[20%]
 */
const POSITIONS: Record<number, string[]> = {
  0: ["left-0", "left-[60%]", "left-[70%]"],
  1: ["left-0", "left-[10%]", "left-[70%]"],
  2: ["left-0", "left-[10%]", "left-[20%]"],
};

const getPanelLeft = (panelIndex: number, openIndex: number): string =>
  POSITIONS[openIndex]?.[panelIndex] ?? "left-0";

/* ─── Panneau individuel ─── */
const AccordionPanel = ({
  index,
  number,
  title,
  subtitle,
  children,
}: AccordionPanelProps) => {
  const { theme } = useContext(ThemeContext);
  const { openIndex, setOpenIndex } = useAccordion();
  const styles = panelStyles(index, theme);
  const isOpen = openIndex === index;
  const left = getPanelLeft(index, openIndex);

  return (
    <div
      className={`absolute top-0 flex h-full w-full rounded-l-3xl overflow-hidden transition-all duration-500 ease-in-out ${left} ${styles.bg}`}
      style={{ zIndex: 10 + index }}
      onMouseMove={() => openIndex !== index && setOpenIndex(index)}
      onClick={() => setOpenIndex(index)}
    >
      {/* ── Tranche inactive : titre vertical ── */}
      <div
        className={`absolute left-0 top-0 flex h-full w-[10%] flex-col items-center justify-center transition-opacity duration-300 ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <span
          className={`font-syne font-black text-lg tracking-tight select-none whitespace-nowrap ${styles.text} opacity-80`}
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {title}
        </span>
      </div>

      {/* ── Contenu principal (caché quand inactif) ── */}
      <div
        className={`relative flex h-full w-full flex-col justify-end px-10 md:px-16 py-12 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Numéro décoratif */}
        <div
          className={`absolute top-6 right-6 font-syne font-black text-[12rem] leading-none select-none opacity-10 ${styles.text}`}
        >
          {number}
        </div>

        <span
          className={`font-inter text-xs font-semibold uppercase tracking-editorial mb-4 block ${styles.muted}`}
        >
          {number}
        </span>

        <h2
          className={`font-syne font-black leading-none tracking-tighter mb-2 text-5xl md:text-6xl lg:text-7xl ${styles.text}`}
        >
          {title}
        </h2>

        <p className={`font-inter text-base mt-3 mb-6 ${styles.muted}`}>
          {subtitle}
        </p>

        <div className={styles.text}>{children}</div>

        <div
          className={`mt-8 h-px w-12 ${index === 2 ? "bg-white/60" : "bg-accent"}`}
        />
      </div>
    </div>
  );
};

/* ─── Carte mobile ─── */
interface MobileSectionProps {
  number: string;
  title: string;
  items: string[];
  accent?: boolean;
  children?: React.ReactNode;
}

const MobileSection = ({
  number,
  title,
  items,
  accent,
  children,
}: MobileSectionProps) => (
  <div
    className={`rounded-2xl p-6 ${
      accent
        ? "bg-accent text-white"
        : "bg-zinc-100 dark:bg-zinc-900 text-editorial-black dark:text-white"
    }`}
  >
    <span className="label-sm mb-3 block opacity-60">{number}</span>
    <h3 className="mb-4 font-syne text-2xl font-black tracking-tight">
      {title}
    </h3>
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 font-inter text-sm">
          <span
            className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${accent ? "bg-white" : "bg-accent"}`}
          />
          {item}
        </li>
      ))}
    </ul>
    {children && <div className="mt-6">{children}</div>}
  </div>
);

/* ─── Accordion principal ─── */
export default function Accordion() {
  const { theme } = useContext(ThemeContext);
  const isLight = theme === "light";

  return (
    <div className="flex h-full flex-col">
      {/* Mobile */}
      <div
        className={`flex flex-col gap-5 px-5 py-8 md:hidden ${isLight ? "bg-white" : "bg-editorial-black"}`}
      >
        <div className="mb-4">
          <span className="label-sm mb-2 block">Développeur Front-End</span>
          <h1 className="font-syne text-3xl font-black tracking-tight">
            Expertise &amp; Actualités
          </h1>
        </div>
        <MobileSection
          number="01"
          title="Web"
          items={[
            "HTML5 / CSS3 · JavaScript · TypeScript",
            "React · Tailwind · PHP / Twig · WordPress",
            "Git · Figma · Docker · Bolt CMS",
          ]}
          accent
        >
          <DownloadLink
            className={cvButtonClass}
            fileName="CV_Riki_Ndinga.pdf"
            showIcon={false}
            fileUrl={pdfCV}
          />
        </MobileSection>
        <MobileSection
          number="02"
          title="Photographie"
          items={["Photographe en studio", "Portraitiste"]}
        >
          <PhotoSiteLink />
        </MobileSection>
        <MobileSection
          number="03"
          title="Actualités"
          items={[
            "IZI by EDF — Dév. Front-End · 2019–présent",
            "Formation React, Ambient IT — Mai 2025",
            "ninae-studio.com · lesarchives.net",
          ]}
        />
      </div>

      {/* Desktop — overflow-hidden pour éviter le débordement à droite */}
      <div className="relative hidden h-full overflow-hidden md:block">
        <AccordionPanel index={0} number="01" title="Actualités">
          <AccordionHPContent>
            <div className="flex flex-col gap-5 font-inter text-sm">
              <div>
                <span className="label-sm mb-2 block opacity-70">
                  Poste actuel
                </span>
                <p className="font-semibold">
                  Développeur Front-End — IZI by EDF
                </p>
                <p className="opacity-60">2019 – présent · +6 ans</p>
              </div>
              <div>
                <span className="label-sm mb-2 block opacity-70">
                  Formation
                </span>
                <p className="font-semibold">React — Ambient IT</p>
                <p className="opacity-60">Mai 2025</p>
              </div>
              <div>
                <span className="label-sm mb-2 block opacity-70">
                  Réalisations
                </span>
                <ul className="flex flex-col gap-1.5">
                  {[
                    {
                      label: "photo.rikitinoza.com",
                      detail: "Site galerie photo",
                    },
                    {
                      label: "ninae-studio.com",
                      detail: "Site vitrine sur mesure",
                    },
                    { label: "lesarchives.net", detail: "Site e-commerce" },
                  ].map(({ label, detail }) => (
                    <li key={label} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                      <span>
                        <a
                          href={`https://${label}`}
                          className="font-medium hover:underline"
                          target="_blank"
                        >
                          {label}
                        </a>{" "}
                        — {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AccordionHPContent>
        </AccordionPanel>

        <AccordionPanel
          index={1}
          number="02"
          title="Photographie"
          subtitle="Photographe portraitiste en studio"
        >
          <AccordionHPContent>
            <div className="flex flex-col gap-5">
              <ul className="flex flex-col gap-2">
                {["Photographe en studio", "Portraitiste"].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 font-inter text-sm"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white/60" />
                    {item}
                  </li>
                ))}
              </ul>

              <PhotoSiteLink />

              <a
                href="https://riki-tinoza.tumblr.com/"
                target="_blank"
                className="font-semibold hover:underline"
              >
                riki-tinoza.tumblr.com/
              </a>
            </div>
          </AccordionHPContent>
        </AccordionPanel>

        <AccordionPanel
          index={2}
          number="03"
          title="Web"
          subtitle="Intégrateur & Développeur Front-End — 10 ans d'expérience"
        >
          <AccordionHPContent>
            <div className="flex flex-col gap-4 font-inter text-sm">
              <div>
                <span className="label-sm mb-2 block opacity-70">Maîtrisé</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "HTML5 / CSS3",
                    "JavaScript",
                    "TypeScript",
                    "React",
                    "Tailwind",
                    "PHP / Twig",
                    "WordPress",
                    "WooCommerce",
                    "Elementor",
                  ].map((s) => (
                    <span
                      key={s}
                      className="rounded border border-white/30 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="label-sm mb-2 block opacity-70">Outils</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Git",
                    "Figma",
                    "Storybook",
                    "Docker",
                    "Jira",
                    "Bolt CMS",
                    "Payload CMS",
                  ].map((s) => (
                    <span
                      key={s}
                      className="rounded border border-white/20 px-2.5 py-0.5 text-xs font-medium text-white/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <DownloadLink
                className={cvButtonClass}
                fileName="CV_Riki_Ndinga.pdf"
                showIcon={false}
                fileUrl={pdfCV}
              />
            </div>
          </AccordionHPContent>
        </AccordionPanel>
      </div>
    </div>
  );
}
