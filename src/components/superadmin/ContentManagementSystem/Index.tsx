import useConfigStore from "@/store/useConfigStore";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button, addToast } from "@heroui/react"
import { useState } from "react";
import SectionRenderer from "./SectionRenderer";
import { IconfigBackendSection } from "@/types/configBackend";
import { Alert } from "@heroui/react"; //temporary remove later 

interface SelectedSectionType {
    page: string;
    section: IconfigBackendSection;
}
//TODO gitignore på JSON filen i backend medans vi utvecklar så får alla ha en egen? kommer skapa många merge conflicts annars i onödan
export default function CMS() {
    const { config } = useConfigStore();
    const [selectedSection, setSelectedSection] = useState<null | SelectedSectionType>(null);

    const handleSave = () => {
        setSelectedSection(null)
        addToast({
            title: "Sparad",
            description: `${selectedSection!.page} är nu uppdaterad!`,
            color: "success",
            variant: "solid",
            timeout: 3000
        });
    }
    return (
        <div className="mt-4 p-4">
            <Alert className="m-1" variant="solid" title="OM NI ÄNDRAR NÅGOT SÅ PUSHA INTE ÄNDRINGEN I BACKEND i filen src/config/pageContent.json (ta bort denna innan deploy)" color="danger" />
            <div className="flex justify-center flex-wrap gap-1">
                {config && Object.entries(config).map(([page, data]) =>
                    <Dropdown key={page}>
                        <DropdownTrigger>
                            <Button color="primary">{data.id}</Button>
                        </DropdownTrigger>
                        <DropdownMenu color="primary" aria-label="Sections">
                            {data.sections.map(section =>
                                <DropdownItem
                                    onPress={async () => {
                                        await setSelectedSection(null);
                                        setSelectedSection({ page: page, section: section });
                                    }}
                                    key={section.id}
                                >
                                    {section.id}
                                </DropdownItem>
                            )}
                        </DropdownMenu>
                    </Dropdown>
                )}
            </div>
            {selectedSection && <SectionRenderer onSave={handleSave} page={selectedSection.page} section={selectedSection.section} />}
        </div>
    )
}