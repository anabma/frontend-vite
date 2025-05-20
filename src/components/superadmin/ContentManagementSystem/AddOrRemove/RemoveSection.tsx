import { Button, addToast } from "@heroui/react";
import { useEffect, useState } from "react";
import { IConfigBackendSection } from "@/types/configBackend";

interface PopUpInputPros {
    page: string;
}

export default function RemoveSection({ page }: PopUpInputPros) {
    const [sectionArr, setSectionArr] = useState<IConfigBackendSection[] | []>([]);
    const [remove, setRemove] = useState<string>("");
    useEffect(() => {
        fetchSections();
    }, [])
    const fetchSections = async () => {
        try {
            const response = await fetch(`http://localhost:3000/pages/config`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            });
            const { data } = await response.json();
            const sections = data[page].sections
            setSectionArr(sections);
            return;
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    const deleteSection = async (sectionId: string) => {
        try {
            const response = await fetch(`http://localhost:3000/pages/${page}/${sectionId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                }
            });
            const { data, error } = await response.json();
            if (response.ok) {
                addToast({
                    title: "Borttagen",
                    description: `${data} togs bort från databasen`,
                    color: "success",
                    variant: "solid",
                    timeout: 3000
                });
            } else {
                addToast({
                    title: "Något gick fel",
                    description: `Error: ${error}`,
                    color: "danger",
                    variant: "solid",
                    timeout: 3000
                })
            }
            return;
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    return (
        <div className="flex flex-col">
            <div className="mt-3">
                {sectionArr && sectionArr.map(section => (
                    <div key={section.id} className="flex flex-row items-center gap-3">
                        {remove !== section.id ?
                            <>
                                <div className="p-4 border rounded-lg bg-gray-50 mb-4 max-h-48">
                                    <div className="flex gap-3 border-b-1">
                                        <p className="font-semibold text-xl">Titel:</p>
                                        <p className="text-xl">{section.title}</p>
                                    </div>
                                    <div className="flex gap-3">
                                        <p className="font-semibold text-xl">Text:</p>
                                        <p className="text-xl">{section.text}</p>
                                    </div>
                                </div>
                                <Button
                                    color="danger"
                                    onPress={() => setRemove(section.id)}
                                >
                                    Ta bort
                                </Button>
                            </> :
                            <div className="mb-4">
                                <p className="font-semibold text-xl text-center">Är du säker på att du vill ta bort {section.id} från hemsidan?</p>
                                <div className="flex justify-center gap-3">
                                    <Button
                                        onPress={async () => {
                                            await deleteSection(section.id);
                                            fetchSections();
                                        }}
                                        color="danger"
                                    >
                                        Ta bort
                                    </Button>
                                    <Button onPress={() => setRemove("")}>
                                        Avbryt
                                    </Button>
                                </div>
                            </div>}
                    </div>
                ))}
            </div>
        </div>
    )
}