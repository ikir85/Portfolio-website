import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

/**
 * Wrapper simple pour le contenu étendu dans les panneaux d'accordéon.
 * L'animation d'apparition est gérée par le parent (AccordionPanel).
 */
export default function AccordionHPContent({ children }: Props) {
  return <div className="font-inter text-sm leading-relaxed">{children}</div>;
}
