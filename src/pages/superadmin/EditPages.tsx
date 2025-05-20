import Section from "@/components/layout/Section";
import CMS from "@/components/superadmin/ContentManagementSystem/Index";
import EditPrices from "@/components/superadmin/EditPrices/EditPrices";
import { Button } from "@heroui/react";
import { useState } from "react";

export default function Page() {
  const [editing, setEditing] = useState("");
  return (
    <Section>
      <h1 className="text-primary text-center">{!editing ? "Ändra priser eller innehåll" : "Hantera " + editing}</h1>
      {!editing && <div className="flex justify-center gap-4">
        <Button color="primary" onPress={() => setEditing("priser")}>Priser</Button>
        <Button color="primary" onPress={() => setEditing("innehåll")}>Innehåll</Button>
      </div>}
      {editing === "priser" && <EditPrices />}
      {editing === "innehåll" && <CMS />}
      {editing && <div className="flex justify-center">
        <Button className="m-8" color="danger" onPress={() => setEditing("")}>Tillbaka</Button>
      </div>}
    </Section>
  );
}