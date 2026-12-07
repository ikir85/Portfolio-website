import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface DownloadLinkProps {
  fileName: string;
  fileUrl: string;
  className?: string;
  showIcon?: boolean;
}

export default function DownloadLink({
  fileName,
  fileUrl,
  className = "text-xl text-black hover:underline",
  showIcon = true,
}: DownloadLinkProps) {
  return (
    <a className={className} href={fileUrl} download={fileName}>
      {showIcon && (
        <FontAwesomeIcon className="mr-2 text-base" icon={faDownload} />
      )}
      Curriculum Vitae
    </a>
  );
}
