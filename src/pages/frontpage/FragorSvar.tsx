import Accordion from "@/components/common/Accordion";
import Section from "@/components/layout/Section";
import useConfigStore from "@/store/useConfigStore";

export default function Page() {
  const { config } = useConfigStore();
  return (
    <Section>
      <h1 className="text-primary ml-4 mb-6">Vanliga frågor & svar</h1>
      <p className="ml-4 font-medium text-xl mb-2">Här hittar du svar på de vanligaste frågorna kring spelarutbildningsplanen och våra kurser.</p>
      <p className="ml-4 font-medium text-xl mb-8">Hittar du inte det du söker? Tveka inte på att höra av dig till oss så hjälper vi dig!</p>
      <Accordion items={config?.faq.sections} />
    </Section>
  );
}
