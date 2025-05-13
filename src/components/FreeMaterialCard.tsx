import { useState } from "react";
import { Button, Accordion, AccordionItem } from "@heroui/react";
import { Icon } from "@iconify/react/dist/iconify.js";

import { IDocument } from "@/types";
import { loremIpsum } from "lorem-ipsum";

export default function FreeMaterialCard({
  id,
  title,
  description,
  fileURL,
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
        onPress={handleToggle}
        classNames={{
          indicator: "text-white text-2xl sm:text-4xl",
        }}
        className="bg-neutral-400 flex-row items-center justify-between hover:brightness-95 transition-colors duration-1000"
        title={
          <div className="flex flex-row justify-between items-center text-white">
            <div className="flex flex-row">
              <Icon
                icon="mage:light-bulb"
                className="hidden sm:flex w-16 h-16 text-white mr-4 flex-shrink-0"
              />
              <div className="flex flex-col gap-3">
                <h4 className="text-xl sm:text-3xl ">{title}</h4>
                <p
                  className={`text-sm sm:text-base text-white font-light transition-all duration-300 ${
                    isOpen ? "line-clamp-none" : "line-clamp-2"
                  }`}
                >
                  {description}
                </p>
              </div>
            </div>
          </div>
        }
      >
        <div className="flex flex-col items-end sm:gap-4">
          <a href={fileURL}>
            <Button className="h-8 bg-yellow-200 mb-2 sm:w-32 sm:h-10">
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
