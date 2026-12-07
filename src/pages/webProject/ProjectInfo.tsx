interface Props {
  title: string;
  projectLink: string;
  techno?: string;
}

export default function ProjectInfo({ title, projectLink, techno }: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-syne font-bold text-base md:text-lg tracking-tight">
        {title}
      </span>
      <a
        href={projectLink}
        target="_blank"
        rel="noopener noreferrer"
        className="font-inter text-sm text-accent hover:text-accent-hover transition-colors duration-200 flex items-center gap-1"
      >
        {projectLink}
        <svg
          className="w-3 h-3 opacity-60"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17L17 7M17 7H7M17 7v10"
          />
        </svg>
      </a>
      {techno && (
        <span className="font-inter text-xs opacity-50">{techno}</span>
      )}
    </div>
  );
}
