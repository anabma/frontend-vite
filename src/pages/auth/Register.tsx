import { FaCalculator } from "react-icons/fa";
import { FaPencilAlt } from "react-icons/fa";

import Section from "@/components/layout/Section";
import PriceCalculatorCard from "@/components/PriceCalculatorCard";
import RegisterForm from "@/components/RegisterForm";

export default function Page() {
  return (
    <>
      <Section>
        <h1 className="text-branding1">Registrera din förening</h1>
        <p className="font-medium text-lg mb-10">
          Starta registreringen genom att fylla i formuläret nedan eller skicka
          en intresseanmälan{" "}
          <a
            href="/onboarding"
            className="text-branding3 font-semibold underline"
          >
            HÄR
          </a>{" "}
          vid frågor och funderingar
        </p>

        <div className="flex flex-row items-center gap-3 mb-3">
          <FaCalculator className="text-branding3 w-5 h-5" />
          <h3 className="text-2xl text-branding3">
            Beräkna kostnaden för din förening
          </h3>
        </div>

        <PriceCalculatorCard />
      </Section>
      <Section className="bg-branding3">
        <div className="flex flex-row items-center gap-3 mb-3">
          <FaPencilAlt className="text-white w-5 h-5" />
          <h3 className="text-2xl text-white ">Registrera din förening här</h3>
        </div>
        <RegisterForm />
      </Section>
    </>
  );
}
