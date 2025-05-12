import { useEffect } from "react";
import { LoremIpsum } from "lorem-ipsum";
// import { Button } from "@heroui/react";

import { siteConfig } from "@/config/site";
import useConfigStore from "@/store/useConfigStore";
import Hero from "@/components/layout/Hero";
import Section from "@/components/layout/Section";
import FeatureCard from "@/components/common/FeatureCard";
import FeatureCardGroup from "@/components/common/FeatureCardGroup";
import Accordion from "@/components/common/Accordion";
import Logo from "@/assets/logo_01.svg";
// import heroImage from "@/assets/images/emilio-garcia-AWdCgDDedH0-unsplash.jpg";
import backendHelper from "@/utils/backendConfigHelper";
const lorem = new LoremIpsum();

export default function IndexPage() {
  const { config, setConfig } = useConfigStore();

  useEffect(() => {
    fetchBackEndConfig();
  }, []);

  const fetchBackEndConfig = async () => {
    try {
      const response = await fetch(`http://localhost:3000/pages/config`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const { data } = await response.json();
        setConfig(data);
        return data;
      }
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  return (
    <>
      {/* <Hero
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
            <h1 className="title">{config ? backendHelper(config.landingpage.sections, "hero")?.title : siteConfig.name}</h1>
              <p className="">{config ? backendHelper(config.landingpage.sections, "hero")?.text : lorem.generateSentences(3)}</p>
            <Button>Kom igång nu</Button>
          </div>
        </Section>
      </Hero> */}

      <Hero dark top minHeight="sm" className="bg-primary text-shadow-lg/50">
        <Section
          classes={{ innerContainer: "flex flex-col text-center pa-sm" }}
          maxWidth="3xl"
        >
          <img src={Logo} alt="Logga" className="w-full max-w-[100px] mx-auto" />
          <h1 className="title">
            {config
              ? backendHelper(config.landingpage.sections, "hero")?.title
              : siteConfig.name}
          </h1>
          <p className="">
            {config
              ? backendHelper(config.landingpage.sections, "hero")?.text
              : lorem.generateSentences(3)}
          </p>
        </Section>
      </Hero>

      <Section maxWidth="4xl">
        <FeatureCardGroup>
          <FeatureCard
            title="Enkelt"
            icon="famicons:football-outline"
            textContent={
              config
                ? backendHelper(config.landingpage.sections, "featureCard1")
                    ?.text
                : lorem.generateSentences(1)
            }
          />
          <FeatureCard
            title="Inspirerande"
            icon="mage:light-bulb"
            textContent={
              config
                ? backendHelper(config.landingpage.sections, "featureCard2")
                    ?.text
                : lorem.generateSentences(1)
            }
          />
          <FeatureCard
            title="Vetenskapligt"
            icon="hugeicons:brain-02"
            textContent={
              config
                ? backendHelper(config.landingpage.sections, "featureCard3")
                    ?.text
                : lorem.generateSentences(1)
            }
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
