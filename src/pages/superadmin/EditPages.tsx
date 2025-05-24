import { useState } from "react";
import { Button } from "@heroui/react";

import Section from "@/components/layout/Section";
import CMS from "@/components/superadmin/ContentManagementSystem";

export default function Page() {
  return (
    <Section>
      <h1>Hantera sidor</h1>
      <CMS />
    </Section>
  );
}
