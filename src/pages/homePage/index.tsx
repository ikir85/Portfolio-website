import { AccordionProvider } from "../../components/context/AccordionContext";
import Accordion from "./accordionHP";

export const Home = () => {
  return (
    <AccordionProvider>
      <div className="relative h-full">
        <Accordion />
      </div>
    </AccordionProvider>
  );
};
