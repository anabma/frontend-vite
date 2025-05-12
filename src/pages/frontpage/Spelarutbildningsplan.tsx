import Section from "@/components/layout/Section";
import useConfigStore from "@/store/useConfigStore";
import backendHelper from "@/utils/backendConfigHelper"

import { LoremIpsum } from "lorem-ipsum";
const lorem = new LoremIpsum();

export default function Page() {
  const { config } = useConfigStore();
  
  return (
    <Section>
      <h1>{config ? backendHelper(config.spelarutbildningsplan.sections, "main")?.title : "Vår Spelarutbildningsplan"}</h1>
      <p>{config ? backendHelper(config.spelarutbildningsplan.sections, "main")?.text : lorem.generateSentences(3)}</p>
    </Section>
  );
}
