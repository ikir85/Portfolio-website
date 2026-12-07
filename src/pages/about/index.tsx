import MainContent from "./mainContent";
import RightSection from "./rightSection";

export default function About() {
  return (
    <div className="flex h-full">
      {/* Left: text content */}
      <div className="flex flex-1 flex-col justify-center px-6 pb-12 pt-8 md:px-12 lg:px-20">
        <MainContent />
      </div>
      {/* Right: image */}
      <RightSection />
    </div>
  );
}
