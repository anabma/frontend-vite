import { useState } from "react";
import { Button, Accordion, AccordionItem } from "@heroui/react";

import defaultImage from "@/assets/images/fotball.jpg";
import { IDocument } from "@/types";

export default function FreeMaterialCard({
  id,
  title,
  description,
  fileURL,
  imgURL,
}: IDocument) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <Accordion variant="splitted" className="flex flex-col gap-3">
      <AccordionItem
        key={id}
        aria-label={`Visa material för ${title}`}
        classNames={{
          indicator: "text-branding3 text-2xl sm:text-4xl",
        }}
        className="bg-white flex-row items-center justify-between hover:brightness-95 transition-colors duration-1000"
        title={
          <div className="flex flex-row justify-between items-center text-branding1">
            <div className="flex flex-row items sm:h-40">
              <img
                // src={imgURL || defaultImage} //När ladda upp bild fungerar på hantera gratismaterial
                src={defaultImage}
                alt="Dokumentbild"
                className="hidden sm:flex mr-4 w-auto h-auto flex-shrink-0 rounded-lg"
              />
              <div className="flex flex-col gap-3">
                <h4 className="text-xl sm:text-3xl ">{title}</h4>
                <p
                  className={`text-sm sm:text-base text-branding1 font-light transition-all duration-300 ${
                    isOpen ? "line-clamp-none" : "line-clamp-2"
                  }`}
                >
                  {description}
                </p>
              </div>
            </div>
          </div>
        }
        onPress={handleToggle}
      >
        <div className="flex flex-col items-end sm:gap-4">
          <a href={fileURL}>
            <Button className="h-8 bg-branding2 mb-2 sm:w-32 sm:h-10">
              <p className="hidden sm:flex font-semibold">Ladda ner</p>
              <img
                src="/Download_icon.svg"
                alt="download-icon"
                className="w-6"
              />
            </Button>
          </a>
        </div>
      </AccordionItem>
    </Accordion>
  );
}
