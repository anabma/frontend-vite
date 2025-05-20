import { Dropdown, DropdownTrigger, Button, DropdownMenu, DropdownItem, addToast } from "@heroui/react";
import AddSection from "@/components/superadmin/ContentManagementSystem/EditTextOrTitle/SectionRenderer";
import { IConfigBackendSection, IConfigBackend } from "@/types/configBackend";
interface SelectedSectionType {
    page: string;
    section: IConfigBackendSection;
}
interface EditTextOrTitleProps {
    data: {} | IConfigBackend
    handleSelectedSection: (state: null | SelectedSectionType) => void;
    selectedSection: any;
}
export default function EditTextOrTitle({ data, selectedSection, handleSelectedSection }: EditTextOrTitleProps) {

    const handleSave = () => {
        handleSelectedSection(null)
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
            <div className="flex justify-center flex-wrap gap-1">
                {data && Object.entries(data).map(([page, data]) =>
                    <Dropdown key={page}>
                        <DropdownTrigger>
                            <Button color="primary">{data.id}</Button>
                        </DropdownTrigger>
                        <DropdownMenu color="primary" aria-label="Sections">
                            {data.sections.map(section =>
                                <DropdownItem
                                    onPress={async () => {
                                        await handleSelectedSection(null);
                                        handleSelectedSection({ page, section });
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
            {selectedSection &&
                <AddSection
                    onSave={handleSave}
                    page={selectedSection.page}
                    section={selectedSection.section}
                />}
        </div>
    )
}