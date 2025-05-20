import { Button, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { useState } from "react";
import AddSection from "./AddSection";
import RemoveSection from "./RemoveSection";


interface AddOrRemoveProps {
    arr: [] | string[]
    handleSelectedSection: (state: null | string) => void;
    selectedSection: any;
}
export default function AddOrRemove({ arr, handleSelectedSection, selectedSection }: AddOrRemoveProps) {

    const [editing, setEditing] = useState("");
    const handleSave = () => {
        handleSelectedSection(null)
    }
    const handleCancel = () => {
        setEditing("");
    };
    return (
        <div className="mt-4 p-4">
            <div className="flex justify-center flex-wrap gap-1">
                {arr && arr.map(pageName =>
                    <Dropdown key={pageName}>
                        <DropdownTrigger>
                            <Button color="primary" key={pageName + " trigger"}>{pageName}</Button>
                        </DropdownTrigger>
                        <DropdownMenu color="primary" aria-label="Pages">
                            <DropdownItem
                                color="success"
                                onPress={() => {
                                    setEditing("Add")
                                    handleSelectedSection(pageName)
                                }}
                                key={pageName + " add"}
                            >
                                Lägg till sektion
                            </DropdownItem>
                            <DropdownItem
                            color="danger"
                                onPress={() => {
                                    setEditing("Remove")
                                    handleSelectedSection(pageName)
                                }}
                                key={pageName + " remove"}
                            >
                                Ta bort sektion
                            </DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                )}
            </div>
            {(editing === "Add" ) && <AddSection onCancel={handleCancel} onSave={handleSave} page={selectedSection} />}
            {(editing === "Remove") && <RemoveSection page={selectedSection} />}
        </div>
    )
}