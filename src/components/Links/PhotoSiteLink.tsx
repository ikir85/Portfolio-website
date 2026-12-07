const PHOTO_SITE_URL = "https://photo.rikitinoza.com";

interface PhotoSiteLinkProps {
  title?: string;
  description?: string;
  className?: string;
}

/**
 * Bloc simple (titre, description, lien) vers le portfolio photo.
 */
export default function PhotoSiteLink({
  title = "Portfolio photo",
  description = "Site web gallerie photo, avec dashboard d'administration pour la gestion des séries et des images.",
  className = "",
}: PhotoSiteLinkProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <span className="font-syne text-base font-bold tracking-tight md:text-lg">
        {title}
      </span>
      <p className="max-w-sm font-inter text-sm opacity-70">{description}</p>
      <a
        href={PHOTO_SITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 font-inter text-sm font-semibold text-accent transition-colors duration-200 hover:text-accent-hover"
      >
        photo.rikitinoza.com
        <svg
          className="h-3 w-3 opacity-60"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17L17 7M17 7H7M17 7v10"
          />
        </svg>
      </a>
    </div>
  );
}
