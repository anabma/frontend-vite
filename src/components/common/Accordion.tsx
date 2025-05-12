import useConfigStore from "@/store/useConfigStore";
import { Accordion as HeroAccordion, AccordionItem } from "@heroui/react";

interface AccordionItemData {
  id: string;
  title: string;
  text: string;
  ariaLabel?: string;
}

interface AccordionIndexProps {
  items?: AccordionItemData[];
  variant?: "splitted" | "bordered" | "shadow" | "light";
}

export default function Accordion({
  variant = "splitted",
}: AccordionIndexProps) {
  const { config } = useConfigStore();
  // Default content if no items provided
  const defaultItems: AccordionItemData[] = [
    {
      id: "1",
      title: "Accordion 1",
      text:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      ariaLabel: "Accordion 1",
    },
    {
      id: "2",
      title: "Accordion 2",
      text:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      ariaLabel: "Accordion 2",
    },
    {
      id: "3",
      title: "Accordion 3",
      text:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      ariaLabel: "Accordion 3",
    },
  ];

  const accordionItems = config?.accordion.sections || defaultItems;

  return (
    <HeroAccordion variant={variant}>
      {accordionItems.map((item) => (
        <AccordionItem
          key={item.id}
          title={item.title}
          classNames={{ content: "mb-6" }}
        >
          {item.text}
        </AccordionItem>
      ))}
    </HeroAccordion>
  );
}
