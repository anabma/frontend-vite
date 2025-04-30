import { useState } from "react";
import { Button, Accordion, AccordionItem } from "@heroui/react";
import { Icon } from "@iconify/react/dist/iconify.js";

import { IDocumentsProps } from "@/types/models/free-material";

export default function FreeMaterialCard({
  title,
  description,
  fileURL,
}: IDocumentsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const shortDescription =
    description.split(" ").slice(0, 10).join(" ") + "...";

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <Accordion variant="splitted" className="flex flex-col gap-3">
      <AccordionItem
        key="1"
        aria-label="Accordion 1"
        onPress={handleToggle}
        classNames={{
          indicator: "text-white",
        }}
        className="bg-slate-400 flex-row items-center justify-between hover:brightness-95 transition-colors duration-1000"
        title={
          <div className="flex flex-row justify-between items-center text-white">
            <div className="flex flex-row">
              <Icon
                icon="mage:light-bulb"
                className="w-16 h-16 text-white mr-4 flex-shrink-0"
              />
              <div className="flex flex-col gap-3">
                <h4>{title}</h4>
                <p className="text-m text-gray-800 font-light">
                  {isOpen ? description : shortDescription}
                </p>
              </div>
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-4">
          <a href={fileURL}>
            <Button className="w-32 bg-yellow-200 font-semibold my-2">
              Ladda ner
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
