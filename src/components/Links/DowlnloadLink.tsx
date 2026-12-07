import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface DownloadLinkProps {
  fileName: string;
  fileUrl: string;
  className?: string;
}

export default function DownloadLink({
  fileName,
  fileUrl,
  className = "text-xl text-black hover:underline",
}: DownloadLinkProps) {
  return (
    <a
      className={className}
      href={fileUrl}
      download={fileName}
    >
      <FontAwesomeIcon className="mr-2 text-base" icon={faDownload} />
      Curriculum Vitae
    </a>
  );
}
