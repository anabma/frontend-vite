import { useState, useEffect } from "react";
import { Button } from "@heroui/react";

import { IConfigBackendSection } from "@/types/configBackend";
import Section from "@/components/layout/Section";
import EditTextOrTitle from "@/components/superadmin/cms/EditTextOrTitle";
import AddOrRemove from "@/components/superadmin/cms/AddOrRemove";

interface SelectedSectionType {
  page: string;
  section: IConfigBackendSection;
}

export default function Page() {
  const [editing, setEditing] = useState<string>("");
  const [selectedSection, setSelectedSection] = useState<
    null | SelectedSectionType | string
  >(null);
  const [iterablePages, setIterablePages] = useState([]);
  const [config, setConfig] = useState({});

  useEffect(() => {
    fetchIterablePages();
    fetchConfig();
  }, []);
  const fetchIterablePages = async () => {
    try {
      const response = await fetch("http://localhost:3000/pages/iterable", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const { data } = await response.json();
      setIterablePages(data);

      return;
    } catch (error) {
      console.error("Error: ", error);
    }
  };
  const fetchConfig = async () => {
    try {
      const response = await fetch("http://localhost:3000/pages/config", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      const { data } = await response.json();
      setConfig(data);
      return;
    } catch (error) {
      console.error("Error: ", error);
    }
  };
  const handleSelectedSection = (
    state: null | SelectedSectionType | string
  ) => {
    setSelectedSection(state);
  };

  return (
    <Section>
      <h1>Hantera sidor</h1>
      <div className="flex justify-center gap-3">
        <Button
          variant={editing === "editTextOrTitle" ? "bordered" : "solid"}
          color="primary"
          onPress={() => {
            setSelectedSection(null);
            setEditing("editTextOrTitle");
          }}
        >
          Text/titel
        </Button>
        <Button
          variant={editing === "addOrRemove" ? "bordered" : "solid"}
          color="primary"
          onPress={async () => {
            setSelectedSection(null);
            setEditing("addOrRemove");
          }}
        >
          Lägg till/ta bort
        </Button>
      </div>
      {editing === "editTextOrTitle" && (
        <EditTextOrTitle
          data={config}
          handleSelectedSection={handleSelectedSection}
          selectedSection={selectedSection}
        />
      )}
      {editing === "addOrRemove" && (
        <AddOrRemove
          arr={iterablePages}
          handleSelectedSection={handleSelectedSection}
          selectedSection={selectedSection}
        />
      )}
    </Section>
  );
}
