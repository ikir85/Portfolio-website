import pdfCV from "../../assets/pdf/CV_Ndinga_11_26.pdf";
import DownloadLink from "../../components/Links/DowlnloadLink";

const skillsMastered = [
  "HTML5 / CSS3",
  "Tailwind",
  "JavaScript",
  "TypeScript",
  "React",
  "PHP / Twig",
  "WordPress",
];

const skillsTools = [
  "Git",
  "Figma",
  "Storybook",
  "Docker",
  "Jira",
  "Bolt CMS",
  "Payload CMS",
];

export default function MainContent() {
  return (
    <main className="max-w-xl pt-6 md:pt-12">
      {/* Label */}
      <span className="label-sm mb-4 block">Développeur Front-End</span>

      {/* Big heading */}
      <h1 className="mb-6 font-syne text-5xl font-black leading-none tracking-tighter md:text-7xl">
        À propos
      </h1>
      <span className="accent-bar mb-8" />

      {/* CV en mobile : la photo (et son bouton) n'y est pas affichée */}
      <div className="mb-8 sm:hidden">
        <DownloadLink
          className="inline-flex items-center gap-2 font-inter text-sm font-semibold text-accent underline underline-offset-4"
          fileName="CV_Riki_Ndinga.pdf"
          fileUrl={pdfCV}
        />
      </div>

      {/* Profil */}
      <div className="mb-10 flex flex-col gap-4 font-inter text-sm leading-relaxed opacity-80">
        <p>
          Développeur Front-End et Intégrateur Web avec plus de 10 ans
          d'expérience. Je conçois et optimise des interfaces web performantes
          en alliant rigueur technique et sensibilité design.
        </p>
        <p>
          Titulaire d'un Bachelor en communication (médias interactifs) à
          Montréal, je maîtrise les enjeux de l'expérience utilisateur et de
          l'efficacité du code. J'interviens aux côtés de designers,
          développeurs back-end et chefs de projet pour livrer des solutions
          accessibles et centrées utilisateur.
        </p>
      </div>

      {/* Compétences */}
      <div className="mb-8">
        <span className="label-sm mb-3 block">Maîtrisé</span>
        <div className="mb-5 flex flex-wrap gap-2">
          {skillsMastered.map((skill) => (
            <span
              key={skill}
              className="border-current/20 rounded border px-3 py-1 font-inter text-xs font-medium tracking-wide opacity-70 transition-all duration-200 hover:border-accent hover:text-accent hover:opacity-100"
            >
              {skill}
            </span>
          ))}
        </div>
        <span className="label-sm mb-3 block">Outils</span>
        <div className="flex flex-wrap gap-2">
          {skillsTools.map((skill) => (
            <span
              key={skill}
              className="border-current/20 rounded border px-3 py-1 font-inter text-xs font-medium tracking-wide opacity-50 transition-all duration-200 hover:border-accent hover:text-accent hover:opacity-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Contact rapide */}
      <div className="flex items-center gap-6">
        <a
          href="https://linkedin.com/in/riki-ndinga-oba"
          target="_blank"
          rel="noopener noreferrer"
          className="label-sm transition-colors duration-200 hover:text-accent hover:opacity-100"
        >
          LinkedIn ↗
        </a>
        <a
          href="mailto:riki.ndinga@gmail.com"
          className="label-sm transition-colors duration-200 hover:text-accent hover:opacity-100"
        >
          riki.ndinga@gmail.com
        </a>
      </div>
    </main>
  );
}
