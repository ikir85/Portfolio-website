import ProjectInfo from "./ProjectInfo";
import PhotoSiteLink from "../../components/Links/PhotoSiteLink";
import { Link } from "react-router-dom";
import projects from "../../dataTable/webProject";

const techStack = [
  "HTML",
  "CSS",
  "Tailwind",
  "JavaScript",
  "TypeScript",
  "PHP",
  "React",
  "Twig",
  "WordPress",
  "Woocomerce",
  "Elementor",
  "Bolt CMS",
  "Payload CMS",
];

export default function WebProject() {
  return (
    <div className="flex h-full flex-col gap-12 px-6 py-12 md:px-12 lg:px-20">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="label-sm mb-4 block">Développement</span>
        <h1 className="mb-4 font-syne text-5xl font-black leading-none tracking-tighter md:text-7xl">
          Projets web
        </h1>
        <span className="accent-bar mb-6" />
        {/* Stack badges */}
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="border-current/20 rounded border px-3 py-1 font-inter text-xs font-medium tracking-wide opacity-60 transition-all duration-200 hover:border-accent hover:text-accent hover:opacity-100"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <div className="grid gap-10 md:grid-cols-2">
        {/* React projects */}
        <div>
          <span className="label-sm mb-5 block">Pratiques React</span>
          <ul className="flex flex-col gap-3">
            {projects.map((project) => (
              <li key={project.id}>
                <Link
                  className="group flex items-center gap-3 font-inter text-base transition-colors duration-200 hover:text-accent"
                  to={`/webProject/${project.id}`}
                >
                  <span className="h-px w-4 bg-current opacity-30 transition-all duration-200 group-hover:w-6 group-hover:bg-accent group-hover:opacity-100" />
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Real websites */}
        <div>
          <span className="label-sm mb-5 block">Sites récents</span>
          <ul className="flex flex-col gap-6">
            <li>
              <ProjectInfo
                title="Ninaé studio — Site e-commerce"
                projectLink="https://ninae-studio.com/"
                techno="Custom Theme WordPress · Tailwind · JS"
              />
            </li>
            <li>
              <ProjectInfo
                title="Les Archives — Site e-commerce"
                projectLink="https://lesarchives.net/"
                techno="Custom Theme WordPress · Elementor · Woocomerce · Stripe · Tailwind · JS"
              />
            </li>
            {/* <li>
              <ProjectInfo
                title="By-Grégoire — Site vitrine"
                projectLink="https://by-gregoire.com"
                techno="Custom Theme WordPress · Tailwind · JS"
              />
            </li>*/}
          </ul>
        </div>
      </div>

      {/* Photographie */}
      <div className="max-w-2xl">
        <span className="label-sm mb-5 block">Photographie</span>
        <PhotoSiteLink />
      </div>
    </div>
  );
}
