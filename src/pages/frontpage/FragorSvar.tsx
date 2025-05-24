import Accordion from "@/components/common/Accordion";
import Section from "@/components/layout/Section";
import useConfigStore from "@/store/useConfigStore";
import { Link } from "@heroui/react";
import { useEffect } from "react";

export default function Page() {
  const { config, setConfig } = useConfigStore();
  
  useEffect(() => {
    fetchBackEndConfig();
  }, []);

  const fetchBackEndConfig = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/pages/config`);
      const { data } = await response.json();
      setConfig(data);
      return;
    } catch (error) {
      console.error("Error: ", error);
    }
  };
  return (
    <>
      <Section>
        <h1 className="text-branding1">Vanliga frågor & svar</h1>
        <p className="font-medium">
          Här hittar du svar på de vanligaste frågorna kring
          spelarutbildningsplanen och våra kurser.
        </p>
      </Section>
      <Section className="bg-branding3">
        {config ? <Accordion items={config?.faq.sections} /> : <h2 className="text-white text-center">Kunde inte ladda frågor att visa</h2>}
        <div className="mt-10 text-white text-center">
          <p className="text-lg mb-2">Hittar du inte det du söker?</p>
          <p>
            Tveka inte att kontakta oss{" "}
            <Link href="/onboarding" className="underline font-semibold text-white">
              HÄR
            </Link>{" "}
            så hjälper vi dig!
          </p>
        </div>
      </Section>
    </>
  );
}
