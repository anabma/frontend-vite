import { siteConfig } from "@/config/site";
import { title } from "@/components/primitives";
import AccordionIndex from "@/components/Accordion";
import EmailInput from "@/components/EmailInput";
import LandingPageContainer from "@/components/LandingPageContainer";

export default function IndexPage() {
  return (
    <>
      <h1 className={title({ color: "violet" })}>{siteConfig.name}</h1>
      <p className="p-4">{siteConfig.description}</p>
      <LandingPageContainer />
      <EmailInput />
      <AccordionIndex />
    </>
  );
}
