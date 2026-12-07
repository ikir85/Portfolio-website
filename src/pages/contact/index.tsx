export default function Contact() {
  return (
    <div className="flex h-full flex-1 flex-col items-start justify-center px-6 py-16 md:px-12 lg:px-20">
      {/* Section label */}
      <span className="label-sm mb-6 block">Travaillons ensemble</span>

      {/* Big editorial heading */}
      <h1 className="mb-4 font-syne text-6xl font-black leading-none tracking-tighter md:text-8xl lg:text-9xl">
        Contact
      </h1>

      {/* Accent bar */}
      <span className="accent-bar mb-10" />

      {/* Email — the main CTA */}
      <a
        href="mailto:riki.ndinga@gmail.com"
        className="group flex items-center gap-3 font-syne text-2xl font-bold text-accent transition-colors duration-200 hover:text-accent-hover md:text-4xl"
      >
        riki.ndinga@gmail.com
        <svg
          className="h-6 w-6 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-8 md:w-8"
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

      {/* Availability mention */}
      <p className="mt-10 max-w-sm font-inter text-base leading-relaxed opacity-50">
        Disponible pour des collaborations ou opportunités en CDI / CDD en
        développement front-end.
      </p>
    </div>
  );
}
