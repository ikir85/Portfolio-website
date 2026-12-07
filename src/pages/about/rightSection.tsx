import imageRight from "../../assets/img/surfer_image.jpeg";
import pdfCV from "../../assets/pdf/CV_Ndinga_11_26.pdf";
import DownloadLink from "../../components/Links/DowlnloadLink";

export default function RightSection() {
  return (
    <div className="relative hidden flex-1 overflow-hidden sm:flex">
      {/* Full-cover image */}
      <img
        src={imageRight}
        alt="Riki Tinoza"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark gradient overlay for editorial look */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50" />

      {/* CV download — bottom right */}
      <div className="absolute bottom-0 right-0 z-10 p-8">
        <DownloadLink
          className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/10 px-5 py-2.5 font-inter text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-editorial-black"
          fileName="CV_Riki_Ndinga.pdf"
          fileUrl={pdfCV}
        />
      </div>
    </div>
  );
}
