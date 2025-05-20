import Accordion from "@/components/common/Accordion";
import Section from "@/components/layout/Section";
import useConfigStore from "@/store/useConfigStore";

export default function Page() {
  const { config } = useConfigStore();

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
        <Accordion items={config?.faq.sections} />
        <div className="mt-10 text-white text-center">
          <p className="text-lg mb-2">Hittar du inte det du söker?</p>
          <p>
            Tveka inte att kontakta oss{" "}
            <a href="/onboarding" className="underline font-semibold">
              HÄR
            </a>{" "}
            så hjälper vi dig!
          </p>
        </div>
      </Section>
    </>
  );
}
