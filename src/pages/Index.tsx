import { useEffect } from "react";
import { LoremIpsum } from "lorem-ipsum";
import { siteConfig } from "@/config/site";
import useConfigStore from "@/store/useConfigStore";
import Hero from "@/components/layout/Hero";
import Section from "@/components/layout/Section";
import FeatureCard from "@/components/common/FeatureCard";
import FeatureCardGroup from "@/components/common/FeatureCardGroup";
import Logo from "@/assets/logo_01.svg";
import heroImage from "@/assets/images/fotball.jpg";
import heroImage2 from "@/assets/images/team.jpg";
import backendHelper from "@/utils/backendConfigHelper";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Button } from "@heroui/react";
import { Link } from "react-router-dom";
const lorem = new LoremIpsum();

export default function IndexPage() {
  const { config, setConfig } = useConfigStore();

  useEffect(() => {
    fetchBackEndConfig();
  }, []);

  const fetchBackEndConfig = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pages/config`, {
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
      <Hero dark top className="bg-branding1 text-shadow-lg/50">
        <Section
          classes={{ innerContainer: "flex flex-col text-center p-2" }}
          maxWidth="3xl"
        >
          <img
            src={Logo}
            alt="Logga"
            className="w-full max-w-[100px] mx-auto mb-4"
          />
          <h1 className="title text-white text-5xl">
            {config
              ? backendHelper(config.landingpage.sections, "hero")?.title
              : siteConfig.name}
          </h1>
          <p className="text-xl">
            Strukturerad spelarutveckling för föreningar med ambition
            {/* {config
              ? backendHelper(config.landingpage.sections, "hero")?.text
              : lorem.generateSentences(3)} */}
          </p>
        </Section>
      </Hero>
      <Section maxWidth="4xl">
        <p className="text-center font-medium text-lg">
          Vi stöttar föreningar i att planera, genomföra och följa upp en
          långsiktig utbildning för sina spelare. Vi skapar en röd tråd i
          spelarutvecklingen genom:
        </p>
        <FeatureCardGroup className="flex flex-col ">
          <FeatureCard
            className="shadow-lg shadow-branding2 text-branding3 border-small border-branding3 bg-branding5 w-72 sm:w-80 md:w-full justify-self-center"
            title="STRUKTURERADE TRÄNINGSPROGRAM"
            icon="carbon:soccer"
            // textContent={
            //   config
            //     ? backendHelper(config.landingpage.sections, "featureCard1")
            //         ?.text
            //     : lorem.generateSentences(1)
            // }
          />
          <FeatureCard
            className="shadow-lg shadow-branding2 text-branding3 border-small border-branding3 bg-branding5 w-72 sm:w-80 md:w-full  justify-self-center"
            title="TYDLIGA STEG"
            icon="fluent:text-word-count-20-regular"
            // textContent={
            //   config
            //     ? backendHelper(config.landingpage.sections, "featureCard2")
            //         ?.text
            //     : lorem.generateSentences(1)
            // }
          />
          <FeatureCard
            className="shadow-lg shadow-branding2 text-branding3 border-small border-branding3 bg-branding5 w-72 sm:w-80 md:w-full justify-self-center"
            title="INDIVIDUELLA UTVECKLINGSMÅL"
            icon="game-icons:goal-keeper"
            // textContent={
            //   config
            //     ? backendHelper(config.landingpage.sections, "featureCard3")
            //         ?.text
            //     : lorem.generateSentences(1)
            // }
          />
        </FeatureCardGroup>
      </Section>
      <Hero light bgImg={heroImage}>
        <div className="w-full m-[6rem] mx-auto max-w-4xl h-full flex justify-end items-center">
          <div className="max-w-md p-4 mx-6 bg-white rounded-md border border-gray-800 shadow-md md:p-8">
            <h2 className="text-3xl font-medium md:text-3xl">
              Bygg
              <span className="text-branding3">
                {" "}
                framtidens fotbollsspelare{" "}
              </span>
              med en tydlig{" "}
              <span className="font-semibold">utvecklingplan</span>
            </h2>
          </div>
        </div>
      </Hero>
      <Section classes={{ innerContainer: "mt-14 mb-14" }} maxWidth="5xl">
        <div className="flex gap-8 flex-col md:flex-row md:gap-20">
          <div className="flex flex-col">
            <div>
              <h3 className="text-branding1 mb-3">
                Vårt mål med spelarutbildningen
              </h3>
              <p className="font-medium">
                Vi vill inspirera så många barn och unga som möjligt att spela
                fotboll länge – och ge dem chansen att nå sin fulla potential.
              </p>
            </div>
          </div>
          <div>
            <div className="flex flex-col">
              <h4 className="flex gap-2 items-center mb-2">
                <Icon className="text-branding3" icon="octicon:goal-24" />
                Spelaren i centrum
              </h4>
              <p>
                Vår vision är att utbilda starka och intelligenta
                fotbollsspelare med en god teknisk plattform som är redo för en
                elitsatsning eller seniorspel.
              </p>
              <h4 className="flex gap-2 items-center mt-5 mb-2">
                <Icon
                  className="text-branding3"
                  icon="ion:binoculars-outline"
                />
                En helhetssyn på spelarutbildning
              </h4>
              <p>
                Vi bygger vår spelarutbildning på vetenskaplig forskning genom
                att skapa en utvecklingsmiljö där fysisk, teknisk och mental
                träning är anpassad efter spelarnas ålder och behov.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        classes={{ innerContainer: "px-0 py-0" }}
        className="bg-branding5"
        maxWidth="5xl"
      >
        <FeatureCardGroup>
          <FeatureCard
            className="text-branding3"
            title="Enkel utvecklingsväg"
            icon="hugeicons:chart-up"
            textContent="En tydlig väg för spelare att utvecklas genom strukturerade träningsprogram och individuella mål."
            // textContent={
            //   config
            //     ? backendHelper(config.landingpage.sections, "featureCard1")
            //         ?.text
            //     : lorem.generateSentences(1)
            // }
          />
          <FeatureCard
            className="text-branding3"
            title="Inspirerande utmaningar"
            icon="game-icons:stairs-goal"
            textContent="Vi erbjuder spelarna utmanande och roliga träningsmoment som främjar kontinuerlig utveckling."
            // textContent={
            //   config
            //     ? backendHelper(config.landingpage.sections, "featureCard1")
            //         ?.text
            //     : lorem.generateSentences(1)
            // }
          />
          <FeatureCard
            className="text-branding3"
            title="Vetenskaplig grund"
            icon="la:chalkboard-teacher"
            textContent="Genom SvFF:s och UEFA:s metoder säkerställer vi långsiktig och rätt utveckling för både spelare och tränare."
            // textContent={
            //   config
            //     ? backendHelper(config.landingpage.sections, "featureCard1")
            //         ?.text
            //     : lorem.generateSentences(1)
            // }
          />
        </FeatureCardGroup>
      </Section>
      <Hero dark overlay="bg-branding3/60" minHeight="sm" bgImg={heroImage2}>
        <Section
          classes={{ innerContainer: "flex flex-col items-center text-center" }}
        >
          <div>
            <h3>Från bollkul till seniorfotboll</h3>
            <p>Läs mer om hur vi skapar en röd tråd i spelarutveckling</p>
            <Link to="/spelarutbildningsplan">
              <Button className="bg-branding2 mt-4">Läs mer här</Button>
            </Link>
          </div>
        </Section>
      </Hero>
      {/* <LandingPageContainer /> */}
      {/* <EmailInput /> */}
    </>
  );
}
