import { LoremIpsum } from "lorem-ipsum";
import { Button } from "@heroui/react";

import { siteConfig } from "@/config/site";
// import { title } from "@/components/primitives";
// import EmailInput from "@/components/EmailInput";
// import LandingPageContainer from "@/components/LandingPageContainer";
import Hero from "@/components/layout/Hero";
import heroImage from "@/assets/images/emilio-garcia-AWdCgDDedH0-unsplash.jpg";
import Section from "@/components/layout/Section";
import FeatureCard from "@/components/common/FeatureCard";
import FeatureCardGroup from "@/components/common/FeatureCardGroup";
import Accordion from "@/components/common/Accordion";

import Logo from "@/assets/logo_01.svg";

const lorem = new LoremIpsum();

export default function IndexPage() {
  return (
    <>
      <Hero
        dark
        top
        minHeight="md"
        bgImg={heroImage}
        className="bg-green-800 text-shadow-lg/50"
        overlay="bg-green-700/70"
        imageFilter="contrast(1.5) saturate(1.1)"
      >
        <Section classes={{innerContainer: "flex gap-8"}} maxWidth="4xl">
          <img src={Logo} alt="Logga" className="w-full max-w-[200px]" />
          <div className="flex flex-col gap-4 items-start">
            <h1 className="title">{siteConfig.name}</h1>
            {/* <p className="p-4">{siteConfig.description}</p> */}
            <p className="">{lorem.generateParagraphs(1)}</p>
            <Button>Kom igång nu</Button>
          </div>
        </Section>
      </Hero>

      <Section maxWidth="4xl">
        <FeatureCardGroup>
          <FeatureCard
            title="Enkelt"
            icon="famicons:football-outline"
            textContent={lorem.generateSentences(1)}
          />
          <FeatureCard
            title="Inspirerande"
            icon="mage:light-bulb"
            textContent={lorem.generateSentences(1)}
          />
          <FeatureCard
            title="Vetenskapligt"
            icon="hugeicons:brain-02"
            textContent={lorem.generateSentences(1)}
          />
        </FeatureCardGroup>
      </Section>

      {/* <LandingPageContainer /> */}
      {/* <EmailInput /> */}
      <Section>
        <Accordion />
      </Section>
    </>
  );
}
