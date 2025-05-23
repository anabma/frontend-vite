import { Button, Link } from "@heroui/react";

import Section from "@/components/layout/Section";
import OnboardingStepCard from "@/components/Onboarding/OnboardingStepCard";
import step2Img from "@/assets/images/25e36d241dafae250dc98775f16dce0a3dba9037.png";
import step1Img from "@/assets/images/b7844008dff4336d827525396bdcede14b55e3b1.png";
import step4Img from "@/assets/images/d6a32ffa54da0b1f2566413c9f04e28836ee2b17.png";
import step5Img from "@/assets/images/e522f510aa28bc374bcdc680ff527d7a361dc62a.png";
import step3Img from "@/assets/images/f14b8472a6fbc8404820219d9886366ebccd4462.png";
import ContactRequestForm from "@/components/Onboarding/ContactRequestForm";

export default function Page() {
  return (
    <>
      <Section>
        <h1 className="text-branding1">Kom igång</h1>
        <div className="flex flex-col sm:flex-row gap-4 ">
          <div className="flex flex-col flex-1 gap-4">
            <h5>
              Första gången här? Inga problem!{" "}
              <br className="hidden sm:block" /> Följ stegen nedan för att
              registrera din förening <br className="hidden sm:block" /> och
              komma igång med utbildningen.
            </h5>
            <p>
              Registrera din förening{" "}
              <Link
                href="/register"
                className="text-branding3 font-semibold underline"
              >
                HÄR
              </Link>
              {" "}eller skicka en intresseanmälan nedan
            </p>
          </div>

          <div className="flex flex-col items-left sm:items-center">
            <p className=" font-medium italic">Vill du komma igång direkt?</p>
            <Button
              as={Link}
              className="mt-2 bg-branding3 text-white font-semibold text-xs w-fit "
              href="/register"
            >
              Registrera din förening här
            </Button>
          </div>
        </div>
        <article className="flex flex-col  gap-4 sm:gap-0">
          <h5 className="text-lg font-semibold text-branding3 mt-6 mb-2">
            Framgång börjar med rätt utbildning <br className="sm:hidden" /> -
            för både ledare och lag.
          </h5>

          <OnboardingStepCard
            step={1}
            stepInfo="Fyll i grundläggande uppgifter om föreningen"
            stepImg={step1Img}
          />
          <OnboardingStepCard
            step={2}
            stepInfo="Välj abonnemang utifrån hur många tränare ni vill bjuda in"
            stepImg={step2Img}
          />
          <OnboardingStepCard
            step={3}
            stepInfo="Få en anpassad utbildningsplan baserad på era behov och mål"
            stepImg={step3Img}
          />
          <OnboardingStepCard
            step={4}
            stepInfo="Bjud in tränare till plattformen"
            stepImg={step4Img}
          />
          <OnboardingStepCard
            step={5}
            stepInfo="Tränarna loggar in i Learnifier och börjar sin utbildning"
            stepImg={step5Img}
          />
        </article>
        <div className="bg-branding5 rounded-medium p-6 my-16 shadow-md shadow-stone-300 text-center border-small border-branding3">
          <h3 className="text-2xl font-bold text-branding3 mb-2">
            Gör som andra föreningar <br className="sm:hidden" /> - kom igång
            idag!
          </h3>
          <p className="mb-4 text-base sm:text-lg">
            Registrera din förening och få tillgång till färdiga
            tränarutbildningar anpassade för svensk fotboll. Enkelt att komma
            igång - direkt stöd och uppföljning ingår.
          </p>
          <Button
            className="bg-branding3 text-white font-semibold px-6 py-3 text-sm sm:text-base rounded-lg shadow-md hover:brightness-110 transition"
            href="/register"
            as={Link}
          >
            Registrera din förening nu
          </Button>
        </div>
        <div>
          <p className="text-lg"> Frågor eller funderingar?</p>
          <p>
            Kolla in våra{" "}
            <Link
              href="/faq"
              className="text-branding3 font-semibold italic hover:text-opacity-70"
            >
              Frågor och svar
            </Link>{" "}
            eller skicka ett meddelande nedan så hör vi av oss med mer
            information!
          </p>
        </div>
      </Section>

      <article className="flex flex-col gap-10">
        <div className="bg-branding3">
          <Section>
            <h3 className="text-2xl text-white mb-3">Skicka intresseanmälan</h3>
            <ContactRequestForm />
          </Section>
        </div>
      </article>
    </>
  );
}
